-- jhb_add_partner_logos.sql
-- Adds Netflix, Git, Ubersuggest, Claude, VS Code, Firebase, Supabase and
-- Hostinger to the "Powered by industry-leading platforms & tools" strip.
-- The strip is the jhb_content row with key = 'partners'; its saved items
-- override the code defaults, so the new entries must be appended here (or via
-- Admin -> Partners). Logo files are served from apps/website/public/partners/.
--
-- Existing items and their logos are left untouched. Each new item is appended
-- only if no item with that name exists, so this is safe to run more than once.
--
-- Apply manually in the Supabase SQL editor.

update jhb_content
set data = jsonb_set(
  data,
  '{items}',
  coalesce(data->'items', '[]'::jsonb) || coalesce((
    select jsonb_agg(n.item order by n.ord)
    from (values
      (1, 'Netflix',     '{"name":"Netflix","color":"#E50914","logo":"/partners/netflix.svg"}'::jsonb),
      (2, 'Git',         '{"name":"Git","color":"#F05032","logo":"/partners/git.svg"}'::jsonb),
      (3, 'Ubersuggest', '{"name":"Ubersuggest","color":"#FF6B00","logo":"/partners/ubersuggest.svg"}'::jsonb),
      (4, 'Claude',      '{"name":"Claude","color":"#D97757","logo":"/partners/claude.svg"}'::jsonb),
      (5, 'VS Code',     '{"name":"VS Code","color":"#007ACC","logo":"/partners/vscode.svg"}'::jsonb),
      (6, 'Firebase',    '{"name":"Firebase","color":"#FFA000","logo":"/partners/firebase.svg"}'::jsonb),
      (7, 'Supabase',    '{"name":"Supabase","color":"#3ECF8E","logo":"/partners/supabase.svg"}'::jsonb),
      (8, 'Hostinger',   '{"name":"Hostinger","color":"#673DE6","logo":"/partners/hostinger.svg"}'::jsonb)
    ) as n(ord, name, item)
    where not exists (
      select 1
      from jsonb_array_elements(coalesce(data->'items', '[]'::jsonb)) e
      where lower(e->>'name') = lower(n.name)
    )
  ), '[]'::jsonb)
)
where key = 'partners'
returning key, jsonb_array_length(data->'items') as item_count;

-- If this returns no rows, nothing has been saved for the strip yet and the
-- code defaults (which already include all 14) are in use - nothing to do.

notify pgrst, 'reload schema';
