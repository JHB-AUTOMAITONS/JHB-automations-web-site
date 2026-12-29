// SINGLE rich-text sanitizer for the whole app (admin editor + every preview +
// the live website). Pure string operations — NO DOM — so the exact same logic
// runs in the browser (editor paste) and during SSR / static build (previews and
// published pages). Import it everywhere instead of re-implementing cleanup.
//
// It removes Microsoft Word / Outlook, Google Docs, Apple Pages and LibreOffice
// paste artifacts (conditional comments, <xml>, <o:p>, mso-* styles, Office
// classes), decodes escaped HTML (&lt;div&gt; → real markup that then gets
// cleaned), drops unsafe/unsupported elements (script, style, iframe, object …)
// and keeps a whitelist of real formatting: headings, paragraphs, bold, italic,
// underline, lists, tables, links, images, plus the site's gradient highlight
// spans, colours and font sizes.

// Tags kept in the output (everything else is unwrapped: tag removed, text kept).
const ALLOWED_TAGS = new Set([
  "p", "br", "hr",
  "h1", "h2", "h3", "h4", "h5", "h6",
  "strong", "b", "em", "i", "u", "s", "strike", "del", "ins", "sub", "sup", "mark", "small",
  "ul", "ol", "li", "blockquote", "pre", "code",
  "span", "div", "a", "img", "figure", "figcaption",
  "table", "thead", "tbody", "tfoot", "tr", "td", "th", "caption", "colgroup", "col",
]);

// Elements removed TOGETHER WITH their content — never valid body content here.
const DROP_WITH_CONTENT =
  "script|style|xml|head|title|noscript|iframe|frame|frameset|object|embed|applet|svg|math|template|select|textarea|button|form|input|link|meta|base";

// Void tags that must self-close in the output.
const VOID_TAGS = new Set(["br", "hr", "img", "col"]);

// Inline CSS properties allowed to survive (the editor emits colour, font-size,
// alignment, table borders, image sizing). `mso-*` and anything else is dropped.
const SAFE_STYLE_PROPS = new Set([
  "color", "background", "background-color",
  "text-align", "text-decoration", "text-decoration-line", "text-transform",
  "font-size", "font-weight", "font-style", "font-family",
  "line-height", "letter-spacing", "vertical-align",
  "width", "height", "max-width", "min-width",
  "margin", "margin-top", "margin-right", "margin-bottom", "margin-left",
  "padding", "padding-top", "padding-right", "padding-bottom", "padding-left",
  "border", "border-top", "border-right", "border-bottom", "border-left",
  "border-color", "border-width", "border-style", "border-collapse", "border-radius",
  "display", "list-style", "list-style-type",
]);

// CSS class names the site actually relies on inside rich content. Word's
// "MsoNormal" etc. and Google Docs classes are dropped.
const SAFE_CLASSES = new Set(["grad-text", "rt-checklist", "rt-img", "checked"]);

// `style`, `class` and `title` are allowed on every kept tag; these are extra.
const ATTRS_BY_TAG: Record<string, Set<string>> = {
  a: new Set(["href", "target", "rel"]),
  img: new Set(["src", "alt", "width", "height"]),
  td: new Set(["colspan", "rowspan"]),
  th: new Set(["colspan", "rowspan", "scope"]),
  col: new Set(["span"]),
  colgroup: new Set(["span"]),
  // Heading ids power in-article anchor links (e.g. a table of contents).
  h2: new Set(["id"]),
  h3: new Set(["id"]),
};
const GLOBAL_ATTRS = new Set(["style", "class", "title"]);

function decodeEntities(s: string): string {
  return s
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/&amp;/gi, "&");
}

// True when the string contains escaped tag/comment openings, e.g. "&lt;div&gt;"
// or "&lt;!--". Used so we only decode content that is actually escaped HTML.
function looksEscaped(s: string): boolean {
  return /&lt;\s*\/?[a-z!]/i.test(s) || /&lt;!--/i.test(s);
}

function escAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function filterStyle(value: string): string {
  const kept: string[] = [];
  for (const decl of value.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim().toLowerCase();
    const val = decl.slice(i + 1).trim();
    if (!prop || !val) continue;
    if (prop.startsWith("mso-") || prop.startsWith("-")) continue;
    if (!SAFE_STYLE_PROPS.has(prop)) continue;
    if (/expression\(|javascript:|url\s*\(/i.test(val)) continue;
    if (/mso-/i.test(val)) continue;
    kept.push(`${prop}: ${val}`);
  }
  return kept.join("; ");
}

function filterClass(value: string): string {
  return value
    .split(/\s+/)
    .filter((c) => SAFE_CLASSES.has(c))
    .join(" ");
}

function safeUrl(val: string, kind: "href" | "src"): string | null {
  const v = val.trim();
  if (!v) return null;
  if (/^\s*(javascript|vbscript|file):/i.test(v)) return null;
  if (/^\s*data:/i.test(v)) return kind === "src" && /^data:image\//i.test(v) ? v : null;
  return v;
}

// Tokenise an attribute string into name / value pairs.
const ATTR_RE = /([a-zA-Z_:][\w:.-]*)\s*(?:=\s*("([^"]*)"|'([^']*)'|[^\s"'=<>`]+))?/g;

function filterAttrs(tag: string, attrsStr: string): string {
  if (!attrsStr || !attrsStr.trim()) return "";
  const allowedForTag = ATTRS_BY_TAG[tag];
  const out: string[] = [];
  ATTR_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = ATTR_RE.exec(attrsStr))) {
    if (m[0] === "") { ATTR_RE.lastIndex++; continue; }
    const name = m[1].toLowerCase();
    const raw = m[3] ?? m[4] ?? m[2] ?? "";
    if (name.startsWith("on")) continue;      // event handlers
    if (name.includes(":")) continue;          // xml:lang, o:*, v:*, w:*
    if (name.startsWith("data-")) continue;     // editor/Office metadata
    if (name === "style") { const v = filterStyle(raw); if (v) out.push(`style="${escAttr(v)}"`); continue; }
    if (name === "class") { const v = filterClass(raw); if (v) out.push(`class="${escAttr(v)}"`); continue; }
    if (name === "href") { const u = safeUrl(raw, "href"); if (u) out.push(`href="${escAttr(u)}"`); continue; }
    if (name === "src") { const u = safeUrl(raw, "src"); if (u) out.push(`src="${escAttr(u)}"`); continue; }
    if (name === "id") {
      // Only on headings (see ATTRS_BY_TAG) and only URL-fragment-safe values,
      // so ids can never collide with scripts/styles or break out of the attribute.
      if (allowedForTag?.has("id") && /^[A-Za-z][\w-]{0,79}$/.test(raw)) out.push(`id="${raw}"`);
      continue;
    }
    if (!GLOBAL_ATTRS.has(name) && !(allowedForTag && allowedForTag.has(name))) continue;
    out.push(raw !== "" ? `${name}="${escAttr(raw)}"` : name);
  }
  return out.length ? " " + out.join(" ") : "";
}

const TAG_RE = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:[^>"']|"[^"]*"|'[^']*')*?)\s*(\/?)>/g;

function whitelistTags(html: string): string {
  return html.replace(TAG_RE, (_full, slash: string, name: string, attrs: string) => {
    const tag = name.toLowerCase();
    if (!ALLOWED_TAGS.has(tag)) return "";          // unwrap: drop tag, keep text
    if (slash) return `</${tag}>`;
    const filtered = filterAttrs(tag, attrs || "");
    return VOID_TAGS.has(tag) ? `<${tag}${filtered} />` : `<${tag}${filtered}>`;
  });
}

/**
 * Clean any admin-authored / pasted rich HTML for safe, artifact-free rendering.
 * Safe on null/undefined. Returns "" for empty input.
 */
export function sanitizeRichText(input: string | null | undefined): string {
  if (!input || typeof input !== "string") return "";
  let s = input;

  // 1. Decode escaped HTML when the content is actually escaped markup.
  for (let i = 0; i < 2 && looksEscaped(s); i++) s = decodeEntities(s);

  // 2. Strip BOM / zero-width characters Word & Docs inject.
  s = s.replace(/[﻿​-‍⁠]/g, "");

  // 3. Processing instructions (<?xml … ?>) and doctypes.
  s = s.replace(/<\?[\s\S]*?\?>/g, "").replace(/<!doctype[^>]*>/gi, "");

  // 4. Comments — normal AND Office conditional (<!--[if …]> … <![endif]-->),
  //    plus downlevel-revealed conditionals (<![if …]> … <![endif]>).
  s = s.replace(/<!--[\s\S]*?-->/g, "");
  s = s.replace(/<!\[[^\]]*\]>/g, "");

  // 5. Elements removed with their content, then any dangling void variants
  //    (e.g. <meta>, <link>, an unclosed <style>).
  s = s.replace(new RegExp(`<(${DROP_WITH_CONTENT})\\b[\\s\\S]*?</\\1\\s*>`, "gi"), "");
  s = s.replace(new RegExp(`<\\/?(${DROP_WITH_CONTENT})\\b[^>]*>`, "gi"), "");

  // 6. Any namespaced Office tag (<o:p>, <w:…>, <v:…>, <st1:…>) — keep inner text.
  s = s.replace(/<\/?[a-z][a-z0-9]*:[^>]*>/gi, "");

  // 7. Whitelist tags + filter their attributes.
  s = whitelistTags(s);

  // 8. Remove now-empty inline wrappers (empty spans, bold-of-nothing, …).
  let prev: string;
  do {
    prev = s;
    s = s.replace(
      /<(span|b|i|u|em|strong|small|mark|font|sub|sup|a)(\s[^>]*)?>(?:\s|&nbsp;|&#160;|<br\s*\/?>)*<\/\1>/gi,
      "",
    );
  } while (s !== prev);

  return s.trim();
}

// Compose with heading-tag stripping for fields injected INTO a heading element.
export function sanitizeHeading(input: string | null | undefined): string {
  return sanitizeRichText(input).replace(/<\/?h[1-6]\b[^>]*>/gi, "");
}

// Remove the LINKS from already-sanitized rich text while keeping the words.
// Powers the "Show section link" toggle on sections whose only links are ones
// the admin typed inside the rich text (the editor's 🔗 button), where there is
// no structured href field to blank. Only the <a> wrapper is unwrapped — the
// text it wrapped, and every other tag (bold, colour, lists), is left untouched,
// so turning links off never deletes any of the copy.
// Input is expected to have been through sanitizeRichText already (that is what
// guarantees the markup is well-formed and the tag set is known).
export function stripAnchors(input: string | null | undefined): string {
  if (!input) return "";
  // No anchor → return as-is so the common case allocates nothing.
  if (!/<a\b/i.test(input)) return input;
  return input.replace(/<a\b[^>]*>/gi, "").replace(/<\/a\s*>/gi, "");
}

// Clean PLAIN-TEXT extraction — for short label fields (card titles, names,
// eyebrows) that are rendered as raw {text}, not HTML, but may have been polluted
// by a Word/Docs paste. Removes the junk, then strips ALL remaining tags and
// decodes entities so only readable text remains (never any visible markup).
export function stripToPlainText(input: string | null | undefined): string {
  const cleaned = sanitizeRichText(input);
  return cleaned
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#0*39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}

// ---------------------------------------------------------------------------
// Server-side deep clean for fetched content.
//
// Rich fields pasted from Microsoft Word / Outlook / Docs carry huge hidden blobs
// (<!--[if gte mso 9]><xml>…, <style>MsoNormalTable…, <o:p>) — ~35KB EACH. The
// renderers already strip them for display, but when the raw string is handed to
// a CLIENT component it is still serialised into the page payload (we measured a
// service page whose HTML was 1.2MB, of which ~875KB was this junk, and a home
// page that ran the sanitizer regexes over 175KB in the visitor's browser).
// Call deepCleanRichText() on data right after it is fetched, on the server, so
// the junk never crosses the server→client boundary. It only touches strings that
// actually contain Office markers, so ordinary content is returned unchanged.
// ---------------------------------------------------------------------------
const OFFICE_JUNK =
  /<!--\s*\[if\b|<!\[if\b|<\/?[owvx]:[a-z]|\bclass\s*=\s*["']?Mso|\bmso-[a-z-]+\s*:|<!--\s*(?:Start|End)Fragment|<\?xml/i;

export function deepCleanRichText<T>(value: T): T {
  if (typeof value === "string") {
    return (OFFICE_JUNK.test(value) ? sanitizeRichText(value) : value) as unknown as T;
  }
  if (Array.isArray(value)) {
    return value.map((v) => deepCleanRichText(v)) as unknown as T;
  }
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      out[k] = deepCleanRichText(v);
    }
    return out as T;
  }
  return value;
}
