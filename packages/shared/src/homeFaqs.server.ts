import { createClient } from "./supabase/server";
import type { HomeFaq } from "./homeFaqs";
import { sanitizeRichText } from "./richText";

const COLS = "id, question, answer, sort_order, active";

// Public: active FAQs in display order.
export async function getActiveHomeFaqs(): Promise<HomeFaq[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("jhb_home_faqs")
      .select(COLS)
      .eq("active", true)
      .order("sort_order", { ascending: true });
    // Clean answers HERE, on the server. FAQ answers pasted from Microsoft Word
    // carry ~35KB of hidden <!--[if gte mso 9]> / <style> markup each. The FAQ is a
    // client component, so unsanitised answers were (a) serialised into every page's
    // payload, (b) re-sanitised by regex in the visitor's browser on every load, and
    // (c) leaked Word CSS into the FAQPage structured data. Sanitising once at fetch
    // time fixes all three and is idempotent for already-clean content.
    return ((data as HomeFaq[]) ?? []).map((f) => ({ ...f, answer: sanitizeRichText(f.answer) }));
  } catch {
    return [];
  }
}

// Admin: every FAQ (active + inactive).
export async function getAllHomeFaqs(): Promise<HomeFaq[]> {
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("jhb_home_faqs")
      .select(COLS)
      .order("sort_order", { ascending: true });
    return (data as HomeFaq[]) ?? [];
  } catch {
    return [];
  }
}
