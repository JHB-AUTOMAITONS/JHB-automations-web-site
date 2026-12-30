// Home page copy for the primary keyword "digital marketing company in salem".
//
// Each new value is used only while the database still holds the exact old text
// it replaces (compared as visible text). Anything edited in the admin panel, or
// updated by supabase/migrations/jhb_home_seo_digital_marketing_company_salem.sql,
// wins over this file. The Founder Perspective block and testimonials are not
// listed here.

const norm = (v) =>
  String(v ?? "")
    .replace(/<!--[\s\S]*?-->|<(style|script|xml)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, "")
    .toLowerCase();

const swap = (current, old, next) => (norm(current) === old ? next : current);

// [[block, field], old text, new value]
const FIELDS = [
  [
    [
      "hero",
      "badge"
    ],
    "next-genaiautomationagency",
    "SEO • Ads • Social Media • AI Automation"
  ],
  [
    [
      "hero",
      "title"
    ],
    "growyourbusinesswiththebestitcompany&digitalmarketingsalem",
    "<h1 style=\"text-align: center;\"><span style=\"font-size: 38px;\">Digital Marketing Company in Salem <span class=\"grad-text\">That Grows Your Business</span></span></h1>"
  ],
  [
    [
      "hero",
      "subtitle"
    ],
    "jhbautomationsisaleadingitcompanyspecialisingindigitalmarketingsalembusinessestrust—helpingyouattracttherightcustomers,buildtrust,andboostsaleswithitsolutions,aiautomation,seo,anddata-drivenmarketingstrategies,allunderoneroof.",
    "<p style=\"text-align: center;\"><span style=\"font-size: 16px; color: rgb(227, 227, 227);\">JHB Automations is a digital marketing company in Salem helping businesses get found on Google, attract the right customers and turn enquiries into sales. SEO, paid ads, social media, websites and AI automation, all under one roof.</span></p>"
  ],
  [
    [
      "hero",
      "imageTitle"
    ],
    "jhbautomations-digitalmarketingsalem&itsolutionssalem",
    "Digital Marketing Company in Salem - JHB Automations"
  ],
  [
    [
      "about",
      "title"
    ],
    "yourtrusteditsolutions&digitalmarketingsalem",
    "<h2 style=\"text-align: center;\"><span style=\"color: rgb(255, 255, 255);\"><span style=\"font-size: 34px;\">A Digital Marketing and <span class=\"grad-text\">IT Company in Salem</span></span></span></h2>"
  ],
  [
    [
      "about",
      "descriptionHtml"
    ],
    "jhbautomationsisanext-generationaiautomationagencyinsalem,helpingambitiousbusinessesautomateoperations,generateleadsonautopilot,andscalefaster.wecombineintelligentaiautomation,websitedevelopment,chatbotdevelopment,andwhatsappautomationwithdata-drivendigitalmarketing—makingusthebestitcompanyinsalemforbusinessesreadytogrow.",
    "<p style=\"text-align: center;\"><span style=\"font-size: 16px;\">JHB Automations is an IT company in Salem and a software company in Salem that also handles your marketing. We help local businesses bring in more leads and cut manual work, combining SEO and <a href=\"https://jhbautomations.com/digital-marketing-in-salem/\">digital marketing</a> with <a href=\"https://jhbautomations.com/website-design-company-in-salem/\">websites</a>, <a href=\"https://jhbautomations.com/ai-chatbot-development-company/\">chatbots</a>, <a href=\"https://jhbautomations.com/artificial-intelligence-automation-agency/\">AI automation</a> and WhatsApp automation.</span></p>"
  ],
  [
    [
      "servicesSection",
      "title"
    ],
    "premiumitsolutions&digitalmarketinginsalem",
    "<h2 style=\"text-align: center;\"><span style=\"color: rgb(255, 255, 255);\"><span style=\"font-size: 34px;\">Services from Our <span class=\"grad-text\">Digital Marketing Company in Salem</span></span></span></h2>"
  ],
  [
    [
      "servicesSection",
      "subtitle"
    ],
    "everythingyourbusinessneedstoautomateoperations,rankhigher,andscale—engineeredunderoneroofinsalem.",
    "<p style=\"text-align: center;\"><span style=\"font-size: 16px;\">As a web development company in Salem with in-house marketing, we build what you need and then bring customers to it.</span></p>"
  ],
  [
    [
      "statsHeader",
      "headingLead"
    ],
    "numbersthat",
    "Results That"
  ],
  [
    [
      "testimonialsHeader",
      "headingLead"
    ],
    "trustedby",
    "Trusted by Businesses in"
  ],
  [
    [
      "testimonialsHeader",
      "headingHighlight"
    ],
    "ambitiousteams",
    "Salem and Beyond"
  ],
  [
    [
      "clientLogosHeader",
      "headingLead"
    ],
    "ourvaluable",
    "Brands That Grow With"
  ],
  [
    [
      "clientLogosHeader",
      "headingHighlight"
    ],
    "clients",
    "Our Salem Team"
  ],
  [
    [
      "blogHeader",
      "headingLead"
    ],
    "latestfromthe",
    "Digital Marketing and"
  ],
  [
    [
      "blogHeader",
      "headingHighlight"
    ],
    "blog",
    "Automation Insights"
  ],
  [
    [
      "faqHeader",
      "imageAlt"
    ],
    "digitalmarketingsalem",
    "Digital marketing services FAQ, JHB Automations Salem"
  ],
  [
    [
      "faqHeader",
      "imageTitle"
    ],
    "digitalmarketingsalemanditsolutions",
    "Digital Marketing Company in Salem FAQ"
  ],
  [
    [
      "cta",
      "title"
    ],
    "readytodigitaliseyourbusiness?",
    "Looking for a Digital Marketing Company in Salem?"
  ],
  [
    [
      "cta",
      "textHtml"
    ],
    "getintouchandwewillshowyouthefastestpathtopredictable,automatedgrowth.",
    "<p>Tell us what you want to achieve, and we will show you where to start.</p>"
  ],
  [
    [
      "contactHeader",
      "headingLead"
    ],
    "getin",
    "Talk to Our"
  ],
  [
    [
      "contactHeader",
      "headingHighlight"
    ],
    "touch",
    "Salem Team"
  ],
  [
    [
      "contactHeader",
      "description"
    ],
    "tellusaboutyourgoalsandwe'llmapthefastestpathtoautomated,predictablegrowth—noobligation.",
    "Share your goals and we will suggest a practical plan, with no obligation."
  ]
];

// slug -> [old text, new value]
const CARDS = {
  "search-engine-optimization-agency-in-india": [
    "rankhigherinsalemsearches,getfoundfaster,andownyourcategoryongooglewithdata-drivenseostrategies.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">SEO services in Salem that help you rank on Google. As an SEO company in Salem, we target the searches your customers actually make.</span></div>"
  ],
  "sem-company": [
    "high-intentpaidadcampaignsthatputyoursalembusinessinfrontofready-to-buycustomers—fast,measurableresults.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Google Ads campaigns that reach ready-to-buy customers, with measurable results.</span></div>"
  ],
  "social-media-marketing-agency": [
    "buildaloyallocalaudienceinsalemacrossinstagram,facebook,andlinkedin—andturnfollowersintopayingcustomers.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Social media marketing in Salem on Instagram, Facebook and LinkedIn that builds a local audience and brings enquiries.</span></div>"
  ],
  "digital-marketing-in-salem": [
    "multi-channeldigitalmarketingcampaignsinsalemthatbuildbrandvisibility,generateleads,anddelivermeasurableroi.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Multi-channel campaigns that build visibility, generate leads and track return on spend.</span></div>"
  ],
  "content-marketing-services": [
    "authority-buildingcontentengineeredtoattracttherightaudience,educatethem,andconvertthemintopayingcustomers.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Useful content that answers customer questions and supports your rankings.</span></div>"
  ],
  "influencer-marketing-agency": [
    "partnerwithvettedcreatorsinsalemandacrossindiatobuildbrandtrust,reachnewaudiences,anddriverealsales.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Creators matched to your brand, to reach new audiences.</span></div>"
  ],
  "website-design-company-in-salem": [
    "blazing-fast,conversion-optimisedwebsitesbuiltforsalembusinesses—engineeredtoturnvisitorsintocustomers.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">A website design company in Salem building fast, mobile-friendly sites that turn visitors into enquiries.</span></div>"
  ],
  "ecommerce-website-development-company": [
    "high-performanceecommercestoresbuilttomaximiseordervalue,reducecartabandonment,andretaincustomers.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Online stores with smooth checkout, designed for repeat orders.</span></div>"
  ],
  "mobile-app-development-company": [
    "native-qualitymobileappsthatdelightusersandgrowyourbusiness.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">A mobile app development company in Salem building apps your customers find easy to use.</span></div>"
  ],
  "artificial-intelligence-automation-agency": [
    "end-to-endaiautomationthatrunsyourbusinessoperations24/7—reducingmanualworkandscalingyouroutput.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Automate follow-ups and routine work, so no lead is missed.</span></div>"
  ],
  "ai-chatbot-development-company": [
    "aichatbotsthatengageyourwebsitevisitors,answerquestionsinstantly,andcaptureleadsaroundtheclock—24/7.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">AI chatbots that answer questions and capture leads 24/7.</span></div>"
  ],
  "customized-software-development-company": [
    "tailorexistingsoftwaretofityourexactworkflowsandgoals.",
    "<div style=\"text-align: center;\"><span style=\"font-size: 16px;\">Custom software shaped around the way your business works.</span></div>"
  ]
};

const WHY_ID = "49460063-bc45-4284-b9c9-da3fd2b4388c";
// [prop, old text, new value]
const WHY = [
  [
    "heading",
    "itsolutionsbuiltforsalembusinesses",
    "<h2 style=\"text-align: center;\"><span style=\"font-size: 34px; color: rgb(227, 227, 227);\">Why Choose Our <span class=\"grad-text\">Digital Marketing Company in Salem?</span></span></h2>"
  ],
  [
    "subtitle",
    "beyondmarketing,jhbautomationsisyourcompleteitsolutionspartnerinsalem.fromai-poweredautomationandcustomwebdevelopmenttocrmsystemsandchatbotintegration,webuildthetechnologybackbonethathelpslocalbusinessesrunsmarter,savetime,andscalefaster—allbackedbydata-drivendigitalmarketingthatbringsincustomers.",
    "<p style=\"text-align: center;\"><span style=\"font-size: 16px; color: rgb(227, 227, 227);\">More than a digital marketing agency in Salem, we are one team for marketing and technology. Your ads, SEO, website and CRM work towards one goal: more customers. You get clear updates on what is working.</span></p>"
  ]
];

// FAQ id -> [old question, new question, new answer]
const FAQS = {
  "9f3d0718-584e-4f88-ab0c-98e25615c0e0": [
    "whatservicesdoesjhbautomationsoffer?",
    "What services does your digital marketing company in Salem offer?",
    "<p>We offer SEO, Google Ads, social media, content and influencer marketing, plus website, app, software, chatbot and AI automation services.</p>"
  ],
  "b5714df2-0d28-4226-852c-9e9055b4e7dd": [
    "howdoiknowifyouragencyistherightfitformybusiness?",
    "How do I choose the right digital marketing agency in Salem?",
    "<p>Look for clear goals, regular reporting and past work you can verify. Tell us your goals and we will suggest only what fits.</p>"
  ],
  "ede1a583-f8ab-4008-8e35-7ba65b5ee7cd": [
    "howlongdoesittaketoseeresultsfromseoordigitalmarketing?",
    "How long does SEO or digital marketing take to show results?",
    "<p>Ads can bring enquiries soon after launch. SEO usually takes 3 to 6 months, depending on competition and your website.</p>"
  ],
  "404ed472-a709-463e-9801-8e33c65d3d50": [
    "howmuchdoesdigitalmarketingoritsolutionscostinsalem?",
    "How much does digital marketing cost in Salem?",
    "<p>It depends on your goals, services and ad budget. Share your requirements for a clear quote.</p>"
  ],
  "2d9b0b3c-61bc-4401-94ba-4a9c916050cf": [
    "doyouonlyworkwithbusinessesinsalem,oracrosstamilnaduandindiatoo?",
    "Do you work only with businesses in Salem?",
    "<p>No. We are based in Salem and also work with businesses across Tamil Nadu and India.</p>"
  ]
};

const OLD_META_TITLE = "jhbautomations—digitalmarketingsalem&bestitcompany";
const OLD_META_DESCRIPTION = "jhbautomationsisatopitcompanyfordigitalmarketingsalembusinesses—offeringitsolutions,aiautomationanddata-drivenstrategiesthatdeliverresults.";
const TITLE = "Digital Marketing Company in Salem | IT Company – JHB";
const DESCRIPTION = "JHB Automations is a digital marketing company in Salem for SEO, ads, social media, websites, software and AI automation. Contact us today.";
const KEYWORDS = [
  "digital marketing company in salem",
  "it company in salem",
  "software company in salem",
  "website design company in salem",
  "digital marketing agency in salem",
  "web development company in salem",
  "seo company in salem",
  "seo services in salem",
  "mobile app development company in salem",
  "social media marketing in salem"
];

export function applyHomeCopy(home) {
  const out = { ...home };
  for (const [[block, field], old, next] of FIELDS) {
    out[block] = { ...out[block], [field]: swap(out[block]?.[field], old, next) };
  }
  out.serviceCards = (home.serviceCards ?? []).map((c) =>
    CARDS[c.slug] ? { ...c, short: swap(c.short, ...CARDS[c.slug]) } : c
  );
  out.containers = (home.containers ?? []).map((c) => {
    if (c.id !== WHY_ID) return c;
    const props = { ...c.props };
    for (const [prop, old, next] of WHY) props[prop] = swap(props[prop], old, next);
    return { ...c, props };
  });
  return out;
}

export function applyFaqCopy(faqs) {
  return faqs.map((f) => {
    const entry = FAQS[f.id];
    if (!entry || norm(f.question) !== entry[0]) return f;
    return { ...f, question: entry[1], answer: entry[2] };
  });
}

export function applyMetaCopy(meta) {
  const out = { ...meta, openGraph: { ...meta.openGraph } };
  if (norm(meta.title) === OLD_META_TITLE) {
    out.title = out.openGraph.title = TITLE;
    out.keywords = KEYWORDS;
  }
  if (norm(meta.description) === OLD_META_DESCRIPTION) {
    out.description = out.openGraph.description = DESCRIPTION;
  }
  return out;
}
