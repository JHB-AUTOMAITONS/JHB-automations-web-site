-- jhb_partners_netflix_to_netlify.sql
-- Replaces the "Netflix" entry in the saved "Powered by" strip with "Netlify".
-- The saved jhb_content row (key = 'partners') overrides the code defaults.
-- Order and all other items are kept. Safe to run more than once.
--
-- Apply manually in the Supabase SQL editor.

update jhb_content
set data = jsonb_set(data, '{items}', (
  select jsonb_agg(
    case when lower(e.item->>'name') = 'netflix'
      then '{"name":"Netlify","color":"#00AD9F","logo":"/partners/netlify.svg"}'::jsonb
      else e.item
    end order by e.ord)
  from jsonb_array_elements(data->'items') with ordinality as e(item, ord)
))
where key = 'partners'
  and exists (
    select 1 from jsonb_array_elements(data->'items') i
    where lower(i->>'name') = 'netflix'
  );
