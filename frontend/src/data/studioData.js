export const STUDIO_INFO = {
  brandName: "Stephen",
  fullName: "Stephen Obayuwana",
  role: "Freelance Website Designer & Developer",
  email: "hello@stephenstudio.com",
  whatsappDisplay: "+2348163172595",
  whatsappDigits: "2348163172595",
  profileImage: "/My_Profile_picture_db63f865.png",
  deskImage: "/image_3f5f5f2c.png",
  heroImage: "/My_Profile_picture_db63f865.png",
  portraitImage: "/image_3f5f5f2c.png",
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const NINE_DELIVERABLES = [
  {
    number: "01.",
    title: "Custom mobile-friendly website",
    summary:
      "Designed around how your customers actually browse on their phones.",
    detail:
      "Over 80% of Facebook, Instagram, WhatsApp, and TikTok shoppers visit links on mobile. Every page loads fast, reads cleanly on small screens, and guides visitors straight to ordering or booking.",
  },
  {
    number: "02.",
    title: "Free business email setup (up to 5 emails)",
    summary:
      "Professional addresses like orders@yourbrand.com or info@yourbrand.com.",
    detail:
      "Stop sending invoices and customer replies from a personal Gmail account. I configure up to 5 custom domain mailboxes connected cleanly to your phone and inbox.",
  },
  {
    number: "03.",
    title: "Free 1-year domain & hosting in your name",
    summary:
      "Full legal ownership of your .com or local domain and reliable hosting.",
    detail:
      "Your domain and hosting account are registered directly in your own name—never locked under an agency account—with SSL security and your first year included.",
  },
  {
    number: "04.",
    title: 'WhatsApp "Order / Enquiry" buttons on every page',
    summary:
      "Turn website visitors into ready-to-buy WhatsApp conversations in one tap.",
    detail:
      "Every product, service section, and page includes a tailored WhatsApp button that pre-fills what the customer wants to buy or ask about, saving endless back-and-forth.",
  },
  {
    number: "05.",
    title: "Website contact form setup & configuration",
    summary: "Structured enquiry capture routed directly to your inbox.",
    detail:
      "For clients who prefer email or detailed project briefs, I build and test spam-protected contact forms that capture name, phone, service needed, and message cleanly.",
  },
  {
    number: "06.",
    title: "Free payment gateway setup (for product sellers)",
    summary:
      "Accept card, bank transfer, or mobile checkout right on your site.",
    detail:
      "If you sell physical or digital products, I integrate trusted payment gateways so customers can pay immediately without waiting for you to reply in DMs.",
  },
  {
    number: "07.",
    title: "Free Google Business Profile (GMB) setup",
    summary:
      "Show up when local customers search for what you sell on Google & Maps.",
    detail:
      "Social posts disappear in 24 hours. I set up and optimize your Google Business Profile with categories, service areas, photos, and your website link so buyers find you on search.",
  },
  {
    number: "08.",
    title: 'Free guide: "Get Your First 3 Customers From Your Website"',
    summary: "A practical launch playbook tailored to social media sellers.",
    detail:
      "Step-by-step templates for updating your Instagram bio, WhatsApp status, Facebook page, TikTok link, and past customer broadcasts to bring your first 3 website orders quickly.",
  },
  {
    number: "09.",
    title: "Free 1-year support & website maintenance",
    summary:
      "Ongoing updates, backups, uptime checks, and direct WhatsApp help.",
    detail:
      "Need to change prices, swap photos, add a new offer, or ask a quick question? You get 12 months of direct support and technical maintenance included.",
  },
];

export const PROJECTS = [
  {
    slug: "the-artisan-loaf",
    title: "The Artisan Loaf",
    clientName: "The Artisan Loaf Bakery",
    category: "Food & Hospitality",
    industry: "Bakery & Daily Pre-Orders",
    sourceChannel: "Instagram & WhatsApp",
    year: "2026",
    timeline: "10 Days",
    location: "Manchester, UK",
    image: "/src/assets/images/project_artisan_bakery_1797554211841.jpg",
    imageAlt:
      "Laptop and smartphone showing The Artisan Loaf online bakery ordering website",
    accentHex: "#0F766E",
    summary:
      "Transformed a home-based sourdough and pastry kitchen taking messy Instagram DM orders into a structured daily pre-order website with one-tap WhatsApp confirmation and card checkout.",
    outcomeMetric: "+165% Weekly Pre-Orders in 60 Days",
    outcomeContext:
      "Measured across 8 weeks post-launch vs. prior Instagram DM order logs",
    beforeState:
      "Customers scrolled past daily Instagram Stories, asked for prices individually in DMs, and often forgot to confirm pickup times—causing wasted bakes and late-night admin.",
    solutionBuilt: [
      "Mobile-first daily bake menu with clear cutoff times and collection slots",
      'Direct "Order on WhatsApp" button pre-filling loaf selection and pickup day',
      "Integrated online card payment gateway for weekend pastry boxes",
      "Google Business Profile ranked top 3 locally for sourdough bakery pickup",
    ],
    deliverables: [
      "Custom Mobile Website",
      "WhatsApp Order Buttons",
      "Payment Gateway",
      "Google Business Profile",
      "3 Custom Business Emails",
    ],
    sampleOrderItems: [
      {
        name: "Country Sourdough Loaf",
        price: "$6.50",
        note: "Morning bake · Pickup or local delivery",
      },
      {
        name: "Weekend Croissant Box (6 pcs)",
        price: "$18.00",
        note: "Butter & almond selection",
      },
      {
        name: "Brioche Cinnamon Tray",
        price: "$14.50",
        note: "Warm glaze · Pre-order 24h",
      },
    ],
    testimonial: {
      quote:
        'Before Stephen built our site, I spent two hours every night replying to "how much?" on Instagram. Now people pick their box, pay or tap WhatsApp with their full order ready, and Google Maps brings new locals every weekend.',
      author: "Hannah Mercer",
      role: "Founder, The Artisan Loaf",
    },
    liveDomain: "theartisanloaf.co.uk",
  },
  {
    slug: "lumiere-botanicals",
    title: "Lumière Botanicals",
    clientName: "Lumière Botanicals Skincare",
    category: "Product Sellers",
    industry: "Natural Skincare & Beauty",
    sourceChannel: "TikTok & Instagram",
    year: "2026",
    timeline: "14 Days",
    location: "London, UK",
    image: "/src/assets/images/project_skincare_brand_1797554210810.jpg",
    imageAlt:
      "Tablet and mobile phone displaying Lumiere Botanicals skincare e-commerce website",
    accentHex: "#0F766E",
    summary:
      "Built an independent skincare storefront for a TikTok creator whose viral serum videos were losing buyers because there was no trusted checkout or ingredient FAQ outside DMs.",
    outcomeMetric: "3.2x Conversion Rate From TikTok Bio Link",
    outcomeContext:
      "Tracked over first 90 days after replacing basic link-in-bio page",
    beforeState:
      "Thousands of video views sent shoppers to a plain link page and WhatsApp chat. Many buyers hesitated to send bank transfers to a stranger without seeing full ingredients and reviews.",
    solutionBuilt: [
      "Clean product catalog with ingredient breakdowns, skin-type filters, and customer reviews",
      "Instant card & Apple Pay checkout plus WhatsApp Skin Consultation button on every product page",
      "5 branded @lumierebotanicals.com emails for orders, wholesale, and support",
      "Google Search indexing for flagship facial oil and balancing serum products",
    ],
    deliverables: [
      "Custom Mobile Storefront",
      "Payment Gateway Setup",
      "WhatsApp Consultation Button",
      "5 Business Emails",
      "1-Year Domain & Hosting",
    ],
    sampleOrderItems: [
      {
        name: "Radiance Face Oil (30ml)",
        price: "$34.00",
        note: "Cold-pressed rosehip & sea buckthorn",
      },
      {
        name: "Balancing Botanical Serum",
        price: "$29.00",
        note: "Niacinamide + chamomile extract",
      },
      {
        name: "Complete Glow Routine Set",
        price: "$78.00",
        note: "3-step bundle · Free tracked shipping",
      },
    ],
    testimonial: {
      quote:
        "Customers kept asking if we were a real brand before sending money in DMs. Within a week of launching the website, orders came in while I slept and wholesale boutiques started emailing our branded address.",
      author: "Amara Okafor",
      role: "Founder, Lumière Botanicals",
    },
    liveDomain: "lumierebotanicals.com",
  },
  {
    slug: "forma-coaching",
    title: "Forma Personal Coaching",
    clientName: "Sarah Davis — Fitness & Nutrition",
    category: "Consultants & Services",
    industry: "Fitness & Wellness Consulting",
    sourceChannel: "Facebook & WhatsApp",
    year: "2026",
    timeline: "9 Days",
    location: "Birmingham, UK",
    image: "/src/assets/images/project_fitness_coaching_1797554212142.jpg",
    imageAlt:
      "Laptop showing Forma fitness consultant booking website on an oak desk",
    accentHex: "#0F766E",
    summary:
      "Replaced scattered Facebook posts and manual PDF pricing sheets with a high-trust personal training & nutrition consultation website integrated with WhatsApp booking and contact intake.",
    outcomeMetric: "19 New Monthly Retainer Clients in 8 Weeks",
    outcomeContext:
      "Generated from organic Google Business Profile + Facebook page traffic",
    beforeState:
      "Prospective clients had to message on Facebook Messenger to ask about session rates, availability, and training locations—leading to drop-offs before booking an assessment.",
    solutionBuilt: [
      "Clear coaching program breakdown with transparent package comparison",
      "Interactive Contact Form capturing fitness goals, schedule, and preferred format",
      'One-tap WhatsApp "Book Assessment" button across mobile and desktop pages',
      "Google Business Profile setup capturing local searches for personal trainers",
    ],
    deliverables: [
      "Consultant Website",
      "Contact Form Setup",
      "WhatsApp Booking Buttons",
      "Google Business Profile",
      "First 3 Customers Guide",
    ],
    sampleOrderItems: [
      {
        name: "1-on-1 Fitness Assessment",
        price: "$45.00",
        note: "60-min studio or video consultation",
      },
      {
        name: "Monthly Coaching Retainer",
        price: "$220.00",
        note: "Custom training + weekly check-ins",
      },
      {
        name: "12-Week Nutrition Reset",
        price: "$160.00",
        note: "Meal framework + WhatsApp support",
      },
    ],
    testimonial: {
      quote:
        "Using the launch guide Stephen included, I shared my new site link in my WhatsApp status and local Facebook group and booked three paying clients within four days.",
      author: "Sarah Davis",
      role: "Certified Fitness & Nutrition Coach",
    },
    liveDomain: "formacoaching.co.uk",
  },
  {
    slug: "elara-collective",
    title: "Elara Collective",
    clientName: "Elara Linen & Tailoring Boutique",
    category: "Product Sellers",
    industry: "Independent Fashion Boutique",
    sourceChannel: "Instagram & Facebook",
    year: "2025",
    timeline: "12 Days",
    location: "Bristol, UK",
    image: "/src/assets/images/project_fashion_boutique_1797554212303.jpg",
    imageAlt:
      "Desktop monitor and phone displaying Elara Collective linen fashion boutique catalog",
    accentHex: "#0F766E",
    summary:
      "Elevated an Instagram-only linen clothing boutique into an editorial lookbook and online shop with size guides, direct card checkout, and WhatsApp custom-sizing enquiries.",
    outcomeMetric: "$14,800 Online Sales in First Quarter",
    outcomeContext:
      "Combined direct card checkouts and WhatsApp custom-fit orders",
    beforeState:
      "Followers loved the lookbook photos on Instagram, but digging through old posts to check available sizes and prices frustrated shoppers and capped monthly revenue.",
    solutionBuilt: [
      "Filterable clothing catalog with size charts, fabric care notes, and crisp photography",
      "Dual checkout path: immediate card payment for standard sizes or WhatsApp enquiry for custom tailoring",
      "Branded orders@elaracollective.co.uk email and automated order confirmation",
      "1-year domain registration in the founder’s name with ongoing seasonal catalog support",
    ],
    deliverables: [
      "Mobile-Friendly Catalog",
      "Payment Gateway",
      "WhatsApp Sizing Enquiry",
      "Domain & Hosting (1 Yr)",
      "1-Year Maintenance",
    ],
    sampleOrderItems: [
      {
        name: "Isla Belted Linen Dress",
        price: "$145.00",
        note: "Sizes XS–XL · Sand or Sage",
      },
      {
        name: "Relaxed Studio Linen Shirt",
        price: "$92.00",
        note: "100% European flax linen",
      },
      {
        name: "Bespoke Tailored Trouser",
        price: "$130.00",
        note: "Custom waist & length via WhatsApp",
      },
    ],
    testimonial: {
      quote:
        "Customers tell us our website looks like a major flagship label. Having both instant card checkout and a quick WhatsApp button for sizing questions doubled our repeat buyers.",
      author: "Claire Beaumont",
      role: "Creative Director, Elara Collective",
    },
    liveDomain: "elaracollective.co.uk",
  },
  {
    slug: "kestrel-home-repairs",
    title: "Kestrel Electrical & Smart Home",
    clientName: "Kestrel Trade Services",
    category: "Consultants & Services",
    industry: "Local Trades & Home Services",
    sourceChannel: "Facebook Marketplace & Word of Mouth",
    year: "2025",
    timeline: "7 Days",
    location: "Leeds, UK",
    imageAlt:
      "Kestrel Electrical mobile-first service website and Google Business Profile showcase",
    accentHex: "#0F766E",
    summary:
      "Gave an independent licensed electrician a credible digital storefront, instant WhatsApp quote request buttons, and a verified Google Business Profile ranking across 6 postcode areas.",
    outcomeMetric: "42 Qualified Quote Enquiries / Month",
    outcomeContext:
      "Up from 7–10 sporadic Facebook referrals prior to GMB and website launch",
    beforeState:
      "Relying strictly on Facebook community recommendations meant missing homeowners searching Google for urgent electrical installations, EV chargers, and safety certificates.",
    solutionBuilt: [
      "Service-by-service landing sections with transparent callout fees and safety credentials",
      'Sticky mobile WhatsApp "Send Photo & Get Quote" button for rapid fault assessments',
      "Verified Google Business Profile linked to the website with 28 initial client reviews",
      "Dedicated contact form + quotes@kestrelelectrical.co.uk business inbox",
    ],
    deliverables: [
      "Service Website",
      "Google Business Profile",
      "WhatsApp Quote Buttons",
      "Contact Form Setup",
      "Business Email Setup",
    ],
    sampleOrderItems: [
      {
        name: "Home EV Charger Installation",
        price: "From $420",
        note: "Survey + certified install",
      },
      {
        name: "Landlord Safety Certificate",
        price: "$115.00",
        note: "Same-week digital report",
      },
      {
        name: "Consumer Unit Upgrade",
        price: "Quote via WhatsApp",
        note: "Send fuse box photo for estimate",
      },
    ],
    testimonial: {
      quote:
        "Homeowners take you far more seriously when you have a proper website, a company email, and show up on Google Maps. The WhatsApp photo quote button alone saves me hours of driving.",
      author: "David Gallagher",
      role: "Owner, Kestrel Electrical",
    },
    liveDomain: "kestrelelectrical.co.uk",
  },
  {
    slug: "solace-event-catering",
    title: "Solace Afro-Fusion Catering",
    clientName: "Solace Catering & Platters",
    category: "Food & Hospitality",
    industry: "Event Catering & Party Trays",
    sourceChannel: "WhatsApp Status & TikTok",
    year: "2026",
    timeline: "11 Days",
    location: "Birmingham, UK",
    imageAlt:
      "Solace Afro-Fusion Catering interactive menu and event enquiry website showcase",
    accentHex: "#0F766E",
    summary:
      "Built an interactive catering tray menu and deposit-ready enquiry site for a thriving WhatsApp-status caterer ready to book corporate lunches and milestone events.",
    outcomeMetric: "4x Average Order Value via Corporate Enquiries",
    outcomeContext:
      "Shifted from individual weekend plates to 20–80 guest catering packages",
    beforeState:
      "Corporate offices and party planners loved the food videos on TikTok, but having no downloadable menu, pricing guide, or formal invoice email stalled larger bookings.",
    solutionBuilt: [
      "Tiered party tray and corporate buffet menu with guest-count estimator",
      'Direct WhatsApp "Check Event Date" buttons plus formal event enquiry form',
      "Deposit payment gateway link for confirming event dates immediately",
      "bookings@solacecatering.co.uk business email & 1-year menu update support",
    ],
    deliverables: [
      "Custom Mobile Website",
      "WhatsApp Date Check",
      "Deposit Payment Setup",
      "Contact Form & Emails",
      "1-Year Support",
    ],
    sampleOrderItems: [
      {
        name: "Executive Lunch Tray (15 Guests)",
        price: "$210.00",
        note: "Jollof, suya skewers & plantain",
      },
      {
        name: "Celebration Feast (40 Guests)",
        price: "$540.00",
        note: "Full hot chafing dish setup",
      },
      {
        name: "Weekend Small Chops Box",
        price: "$55.00",
        note: "Puff-puff, samosas & spring rolls",
      },
    ],
    testimonial: {
      quote:
        "Corporate HR managers finally had a proper website and email address to send to their finance team. My very first month online covered the cost of the website five times over.",
      author: "Toluwanimi Balogun",
      role: "Head Chef & Founder, Solace Catering",
    },
    liveDomain: "solacecatering.co.uk",
  },
];

export const SERVICE_PACKAGES = [
  {
    id: "consultants-services",
    name: "Service & Consultant Website",
    audience: "Coaches, consultants, clinics, trades & service businesses",
    turnaround: "7–10 Days",
    summary:
      "Built to turn Facebook, Instagram, and Google searchers into booked consultations and WhatsApp enquiries.",
    highlights: [
      "Custom mobile-friendly multi-page website",
      'WhatsApp "Book / Enquiry" buttons on every page',
      "Configured & spam-protected website contact form",
      "Free 1-year domain & hosting registered in your name",
      "Up to 5 custom business email accounts",
      "Free Google Business Profile (GMB) setup for local search",
      'Free guide: "Get Your First 3 Customers From Your Website"',
      "Free 1-year support & maintenance",
    ],
    recommendedFor: [
      "Consultants, tutors & coaches",
      "Salons, therapists & personal trainers",
      "Trades, repairs, photographers & agencies",
    ],
  },
  {
    id: "social-storefront",
    name: "Product Storefront + Payments",
    audience: "Instagram, TikTok & WhatsApp product sellers",
    turnaround: "10–14 Days",
    summary:
      "Built for businesses selling physical or digital products who want customers to browse, pay online, or order via WhatsApp effortlessly.",
    highlights: [
      "Custom mobile-friendly storefront & product catalog",
      "Free payment gateway setup (cards, transfers & wallets)",
      'WhatsApp "Order Now" buttons pre-filled with product details',
      "Configured contact & wholesale enquiry form",
      "Free 1-year domain & hosting registered in your name",
      "Up to 5 custom business email accounts",
      "Free Google Business Profile (GMB) setup",
      "Free guide + 1-year support & maintenance",
    ],
    recommendedFor: [
      "Fashion, skincare & beauty brands",
      "Bakeries, food platters & meal preppers",
      "Gadget, homeware & gift shops",
    ],
  },
];
