-- jhb_home_seo_digital_marketing_company_salem.sql
-- Home page copy + SEO for the primary keyword "digital marketing company in salem".
-- The Founder Perspective block is not touched. Testimonials are not touched.
-- Run once in the Supabase SQL editor for project ossvdnwcmsjbdlstldhh.
-- Old values are saved to jhb_backup_home_seo (first run only) before any change.

begin;

create table if not exists public.jhb_backup_home_seo (
  source text not null, ref text not null, data jsonb not null,
  saved_at timestamptz not null default now(), primary key (source, ref)
);
alter table public.jhb_backup_home_seo enable row level security;

insert into public.jhb_backup_home_seo (source, ref, data)
  select 'jhb_home', key::text, to_jsonb(h) from public.jhb_home h
  union all select 'jhb_seo', path, to_jsonb(s) from public.jhb_seo s where path = '/'
  union all select 'jhb_home_faqs', id::text, to_jsonb(f) from public.jhb_home_faqs f
  union all select 'jhb_media', m.url, to_jsonb(m) from public.jhb_media m
    where m.url in (select data#>>'{hero,image}' from public.jhb_home
                    union select data#>>'{about,image}' from public.jhb_home)
on conflict do nothing;

-- 1) Section copy (draft and published, so a later Publish keeps it)
update public.jhb_home set data = jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(jsonb_set(data,
  '{hero,badge}', to_jsonb($t$SEO • Ads • Social Media • AI Automation$t$::text)),
  '{hero,title}', to_jsonb($t$<h1 style="text-align: center;"><span style="font-size: 38px;">Digital Marketing Company in Salem <span class="grad-text">That Grows Your Business</span></span></h1>$t$::text)),
  '{hero,highlight}', to_jsonb($t$$t$::text)),
  '{hero,subtitle}', to_jsonb($t$<p style="text-align: center;"><span style="font-size: 16px; color: rgb(227, 227, 227);">JHB Automations is a digital marketing company in Salem helping businesses get found on Google, attract the right customers and turn enquiries into sales. SEO, paid ads, social media, websites and AI automation, all under one roof.</span></p>$t$::text)),
  '{hero,imageTitle}', to_jsonb($t$Digital Marketing Company in Salem - JHB Automations$t$::text)),
  '{about,title}', to_jsonb($t$<h2 style="text-align: center;"><span style="color: rgb(255, 255, 255);"><span style="font-size: 34px;">A Digital Marketing and <span class="grad-text">IT Company in Salem</span></span></span></h2>$t$::text)),
  '{about,descriptionHtml}', to_jsonb($t$<p style="text-align: center;"><span style="font-size: 16px;">JHB Automations is an IT company in Salem and a software company in Salem that also handles your marketing. We help local businesses bring in more leads and cut manual work, combining SEO and <a href="https://jhbautomations.com/digital-marketing-in-salem/">digital marketing</a> with <a href="https://jhbautomations.com/website-design-company-in-salem/">websites</a>, <a href="https://jhbautomations.com/ai-chatbot-development-company/">chatbots</a>, <a href="https://jhbautomations.com/artificial-intelligence-automation-agency/">AI automation</a> and WhatsApp automation.</span></p>$t$::text)),
  '{servicesSection,title}', to_jsonb($t$<h2 style="text-align: center;"><span style="color: rgb(255, 255, 255);"><span style="font-size: 34px;">Services from Our <span class="grad-text">Digital Marketing Company in Salem</span></span></span></h2>$t$::text)),
  '{servicesSection,subtitle}', to_jsonb($t$<p style="text-align: center;"><span style="font-size: 16px;">As a web development company in Salem with in-house marketing, we build what you need and then bring customers to it.</span></p>$t$::text)),
  '{statsHeader,headingLead}', to_jsonb($t$Results That$t$::text)),
  '{statsHeader,headingHighlight}', to_jsonb($t$Speak$t$::text)),
  '{testimonialsHeader,headingLead}', to_jsonb($t$Trusted by Businesses in$t$::text)),
  '{testimonialsHeader,headingHighlight}', to_jsonb($t$Salem and Beyond$t$::text)),
  '{clientLogosHeader,headingLead}', to_jsonb($t$Brands That Grow With$t$::text)),
  '{clientLogosHeader,headingHighlight}', to_jsonb($t$Our Salem Team$t$::text)),
  '{blogHeader,headingLead}', to_jsonb($t$Digital Marketing and$t$::text)),
  '{blogHeader,headingHighlight}', to_jsonb($t$Automation Insights$t$::text)),
  '{faqHeader,imageAlt}', to_jsonb($t$Digital marketing services FAQ, JHB Automations Salem$t$::text)),
  '{faqHeader,imageTitle}', to_jsonb($t$Digital Marketing Company in Salem FAQ$t$::text)),
  '{cta,title}', to_jsonb($t$Looking for a Digital Marketing Company in Salem?$t$::text)),
  '{cta,textHtml}', to_jsonb($t$<p>Tell us what you want to achieve, and we will show you where to start.</p>$t$::text)),
  '{contactHeader,headingLead}', to_jsonb($t$Talk to Our$t$::text)),
  '{contactHeader,headingHighlight}', to_jsonb($t$Salem Team$t$::text)),
  '{contactHeader,description}', to_jsonb($t$Share your goals and we will suggest a practical plan, with no obligation.$t$::text))
where key in ('draft','published');

-- 2) Service card descriptions on the home page only
update public.jhb_home h set data = jsonb_set(h.data, '{serviceCards}', (
  select jsonb_agg(case when v.short is null then c.card
                        else jsonb_set(c.card, '{short}', to_jsonb(v.short)) end order by c.ord)
  from jsonb_array_elements(h.data->'serviceCards') with ordinality as c(card, ord)
  left join (values
  ($t$search-engine-optimization-agency-in-india$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">SEO services in Salem that help you rank on Google. As an SEO company in Salem, we target the searches your customers actually make.</span></div>$t$),
  ($t$sem-company$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Google Ads campaigns that reach ready-to-buy customers, with measurable results.</span></div>$t$),
  ($t$social-media-marketing-agency$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Social media marketing in Salem on Instagram, Facebook and LinkedIn that builds a local audience and brings enquiries.</span></div>$t$),
  ($t$digital-marketing-in-salem$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Multi-channel campaigns that build visibility, generate leads and track return on spend.</span></div>$t$),
  ($t$content-marketing-services$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Useful content that answers customer questions and supports your rankings.</span></div>$t$),
  ($t$influencer-marketing-agency$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Creators matched to your brand, to reach new audiences.</span></div>$t$),
  ($t$website-design-company-in-salem$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">A website design company in Salem building fast, mobile-friendly sites that turn visitors into enquiries.</span></div>$t$),
  ($t$ecommerce-website-development-company$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Online stores with smooth checkout, designed for repeat orders.</span></div>$t$),
  ($t$mobile-app-development-company$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">A mobile app development company in Salem building apps your customers find easy to use.</span></div>$t$),
  ($t$artificial-intelligence-automation-agency$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Automate follow-ups and routine work, so no lead is missed.</span></div>$t$),
  ($t$ai-chatbot-development-company$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">AI chatbots that answer questions and capture leads 24/7.</span></div>$t$),
  ($t$customized-software-development-company$t$, $t$<div style="text-align: center;"><span style="font-size: 16px;">Custom software shaped around the way your business works.</span></div>$t$)
  ) as v(slug, short) on v.slug = c.card->>'slug'
))
where h.key in ('draft','published') and jsonb_array_length(coalesce(h.data->'serviceCards','[]')) > 0;

-- 3) "Why Choose Us" container below the services
update public.jhb_home h set data = jsonb_set(h.data, '{containers}', (
  select jsonb_agg(case when c.item->>'id' = '49460063-bc45-4284-b9c9-da3fd2b4388c'
    then jsonb_set(jsonb_set(c.item,
      '{props,heading}', to_jsonb($t$<h2 style="text-align: center;"><span style="font-size: 34px; color: rgb(227, 227, 227);">Why Choose Our <span class="grad-text">Digital Marketing Company in Salem?</span></span></h2>$t$::text)),
      '{props,subtitle}', to_jsonb($t$<p style="text-align: center;"><span style="font-size: 16px; color: rgb(227, 227, 227);">More than a digital marketing agency in Salem, we are one team for marketing and technology. Your ads, SEO, website and CRM work towards one goal: more customers. You get clear updates on what is working.</span></p>$t$::text))
    else c.item end order by c.ord)
  from jsonb_array_elements(h.data->'containers') with ordinality as c(item, ord)
))
where h.key in ('draft','published') and jsonb_array_length(coalesce(h.data->'containers','[]')) > 0;

-- 4) Page SEO tags
update public.jhb_seo set
  meta_title = $t$Digital Marketing Company in Salem | IT Company – JHB$t$,
  description = $t$JHB Automations is a digital marketing company in Salem for SEO, ads, social media, websites, software and AI automation. Contact us today.$t$,
  keywords = $t$digital marketing company in salem, it company in salem, software company in salem, website design company in salem, digital marketing agency in salem, web development company in salem, seo company in salem, seo services in salem, mobile app development company in salem, social media marketing in salem$t$,
  og_title = $t$Digital Marketing Company in Salem | IT Company – JHB$t$,
  og_description = $t$JHB Automations is a digital marketing company in Salem for SEO, ads, social media, websites, software and AI automation. Contact us today.$t$
where path = '/';

-- 5) FAQs
update public.jhb_home_faqs set question = $t$What services does your digital marketing company in Salem offer?$t$,
  answer = $t$<p>We offer SEO, Google Ads, social media, content and influencer marketing, plus website, app, software, chatbot and AI automation services.</p>$t$
  where id = '9f3d0718-584e-4f88-ab0c-98e25615c0e0';
update public.jhb_home_faqs set question = $t$How do I choose the right digital marketing agency in Salem?$t$,
  answer = $t$<p>Look for clear goals, regular reporting and past work you can verify. Tell us your goals and we will suggest only what fits.</p>$t$
  where id = 'b5714df2-0d28-4226-852c-9e9055b4e7dd';
update public.jhb_home_faqs set question = $t$How long does SEO or digital marketing take to show results?$t$,
  answer = $t$<p>Ads can bring enquiries soon after launch. SEO usually takes 3 to 6 months, depending on competition and your website.</p>$t$
  where id = 'ede1a583-f8ab-4008-8e35-7ba65b5ee7cd';
update public.jhb_home_faqs set question = $t$How much does digital marketing cost in Salem?$t$,
  answer = $t$<p>It depends on your goals, services and ad budget. Share your requirements for a clear quote.</p>$t$
  where id = '404ed472-a709-463e-9801-8e33c65d3d50';
update public.jhb_home_faqs set question = $t$Do you work only with businesses in Salem?$t$,
  answer = $t$<p>No. We are based in Salem and also work with businesses across Tamil Nadu and India.</p>$t$
  where id = '2d9b0b3c-61bc-4401-94ba-4a9c916050cf';

-- 6) Image alt text
update public.jhb_media set alt_text = $t$Digital marketing company in Salem, JHB Automations$t$
  where url = (select data#>>'{hero,image}' from public.jhb_home where key = 'published');
update public.jhb_media set alt_text = $t$JHB Automations IT company in Salem team$t$
  where url = (select data#>>'{about,image}' from public.jhb_home where key = 'published');

commit;
