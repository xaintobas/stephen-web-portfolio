export const STUDIO_INFO = {
  brandName: "Mr. Stephen",
  fullName: "Stephen Obayuwana",
  role: "Web Designer & Developer",
  email: "hello@websitedesignbysteve.xyz",
  whatsappDisplay: "+2348163172595",
  whatsappDigits: "2348163172595",
  profileImage: "/My_Profile_picture_db63f865.png",
  deskImage: "/image_3f5f5f2c.png",
  heroImage: "/My_Profile_picture_db63f865.png",
  portraitImage: "/image_3f5f5f2c.png",
  testimonialVimeoId: "368513714",
};

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${STUDIO_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export const NINE_DELIVERABLES = [
  {
    number: "01.",
    title: "Custom mobile website",
    summary: "Built to load fast and convert on any screen.",
  },
  {
    number: "02.",
    title: "Up to 5 business emails",
    summary: "Look established with hello@yourcompany.com.",
  },
  {
    number: "03.",
    title: "Free 1-yr domain & hosting",
    summary: "Registered in your name. 100% yours.",
  },
  {
    number: "04.",
    title: "WhatsApp enquiry buttons",
    summary: "Instant chat and order buttons on every page.",
  },
  {
    number: "05.",
    title: "Contact form setup",
    summary: "Clean enquiries sent straight to your inbox.",
  },
  {
    number: "06.",
    title: "Payment gateway setup",
    summary: "Accept secure card & bank payments online.",
  },
  {
    number: "07.",
    title: "Google Business Profile",
    summary: "Show up on Google Search & Maps locally.",
  },
  {
    number: "08.",
    title: '"First 3 Customers" guide',
    summary: "Free practical guide to turn visits into sales.",
  },
  {
    number: "09.",
    title: "1-year support & care",
    summary: "Updates, backups, and direct help all year.",
  },
];

export const PROMISE_CARDS = [
  {
    title: "HIGH CONVERTING",
    body: "Every page is structured to guide visitors smoothly toward calling, booking, or buying.",
    bg: "bg-[#ECFDF5]",
    iconName: "target",
    rotate: "-rotate-2",
  },
  {
    title: "GOOGLE VISIBILITY",
    body: "Clean SEO structure and a Google Business Profile so ready-to-buy clients find you first.",
    bg: "bg-[#F0F9FF]",
    iconName: "search",
    rotate: "rotate-1",
  },
  {
    title: "PROFESSIONAL LOOK",
    body: "Polished design, fast load times, and custom business emails that earn instant trust.",
    bg: "bg-[#FEFCE8]",
    iconName: "award",
    rotate: "-rotate-1",
  },
  {
    title: "SIMPLE PROCESS",
    body: "Zero technical jargon. Clear steps from our first chat to launch day and beyond.",
    bg: "bg-[#F1F5F9]",
    iconName: "smile",
    rotate: "rotate-2",
  },
  {
    title: "100% OWNERSHIP",
    body: "Your domain, hosting, and website are registered in your own name from day one.",
    bg: "bg-[#EEF2FF]",
    iconName: "shield",
    rotate: "-rotate-1",
  },
  {
    title: "1-YEAR SUPPORT",
    body: "I don’t disappear after launch. You get a full year of updates and direct help.",
    bg: "bg-[#ECFEFF]",
    iconName: "lifeBuoy",
    rotate: "rotate-1",
  },
];

export const PROJECTS = [
  {
    slug: "emisk-foods",
    title: "Emisk Foods",
    clientName: "Emisk Foods",
    category: "E-commerce & Orders",
    industry: "Food Retail & Processing",
    sourceChannel: "Google Search & Direct",
    ribbonLabel: "STORE | WHATSAPP ORDERS | GOOGLE",
    ribbonBg: "bg-[#A7F3D0]",
    year: "2026",
    timeline: "10 Days",
    location: "Benin City, Nigeria",
    liveUrl: "https://emiskfoods.com/",
    liveDomain: "emiskfoods.com",
    image: "/image_12a44e98.png",
    imageAlt:
      "Emisk Foods e-commerce website featuring dried catfish, spiced goat meat, and dehydration booking",
    summary:
      "Professional website designed for a NAFDAC-certified dried foods storefront with a custom WhatsApp order flow and and dehydration service booking.",
    outcomeMetric: "5,000+ Packs Delivered",
    outcomeContext: "5.0 Google Rating · Local & diaspora shipping",
    beforeState:
      "Needed a credible, export-ready website to showcase certified packs, commercial drying rates, and verified customer reviews.",
    solutionBuilt: [
      "Featured product grid with quantity selector and one-tap WhatsApp order",
      "Commercial food drying rate table and booking call-to-action",
      "Trust strip highlighting NAFDAC certification and global dispatch",
      "Verified buyer reviews and Google rating visibility",
    ],
    deliverables: [
      "Custom Mobile Website",
      "WhatsApp Ordering",
      "Service Rate Table",
      "Google Visibility Setup",
      "Business Email",
    ],
    sampleOrderItems: [
      {
        name: "Dried Whole Catfish 250g Pack",
        price: "₦5,000",
        note: "Retail pack · sealed",
      },
      {
        name: "Dried Goat Meat 280g Pack",
        price: "₦15,500",
        note: "Deboned spicy Asun",
      },
      { name: "Pap 200g Pack", price: "₦1,500", note: "Traditional corn pap" },
    ],
    testimonial: {
      quote:
        "Professional website designed for a NAFDAC-certified dried foods storefront with a custom WhatsApp order flow and dehydration service booking.",
      author: "Project Highlight",
      role: "Emisk Foods · emiskfoods.com",
    },
  },
  {
    slug: "fdi-hub",
    title: "FDI Hub",
    clientName: "Foodpreneurship Development & Innovation Hub",
    category: "Service Websites",
    industry: "Innovation Hub & Training",
    sourceChannel: "Google & Partners",
    ribbonLabel: "WEBSITE | PROGRAMS | BLOG",
    ribbonBg: "bg-[#BAE6FD]",
    year: "2026",
    timeline: "12 Days",
    location: "Benin City, Nigeria",
    liveUrl: "https://fdihub.ng/",
    liveDomain: "fdihub.ng",
    image: "/image_7f14b0cd.png",
    imageAlt:
      "FDI Hub website showcasing food entrepreneur programs, partner logos, and insights blog",
    summary:
      "Professional website for FDI Hub, featuring the brand credibility, cohort enrollment feature and editorial insights.",
    outcomeMetric: "7+ Partner Orgs",
    outcomeContext: "Structured program enrollment & blog hub",
    beforeState:
      "Needed an authoritative institutional web presence to attract partners, showcase impact, and enroll founders into cohorts.",
    solutionBuilt: [
      "Clear hero messaging with direct program exploration",
      "Partner logo band building instant institutional trust",
      "Program cards with prominent Enroll Now CTAs",
      "Knowledge & Insights blog structure for search visibility",
    ],
    deliverables: [
      "Institutional Website",
      "Program Enrollment Flow",
      "Partner Showcase",
      "Blog & SEO Structure",
      "Contact Form Setup",
    ],
    sampleOrderItems: [
      {
        name: "Go Digital Bootcamp",
        price: "Enrollment Open",
        note: "1-week digital setup",
      },
      {
        name: "Food Enterprise Growth Program",
        price: "Apply Online",
        note: "Coaching & compliance",
      },
      {
        name: "Partnership Enquiry",
        price: "Custom",
        note: "hello@fdihub.com.ng",
      },
    ],
    testimonial: {
      quote:
        "Professional website for FDI Hub that has helped to position the brand professionally for institutional partners while guiding entrepreneurs straight into active program enrollments.",
      author: "Project Highlight",
      role: "FDI Hub · fdihub.ng",
    },
  },
  {
    slug: "atiode-solar",
    title: "Atiode Solar Systems",
    clientName: "Atiode Solar Systems Ltd.",
    category: "E-commerce & Orders",
    industry: "Renewable Energy",
    sourceChannel: "Google Search & Local",
    ribbonLabel: "PRODUCTS | SEO | QUOTE LEADS",
    ribbonBg: "bg-[#FDE68A]",
    year: "2025",
    timeline: "14 Days",
    location: "Benin City, Nigeria",
    liveUrl: "https://www.atiodesolarsystem.com/",
    liveDomain: "atiodesolarsystem.com",
    image: "/image_bdba1615.png",
    imageAlt:
      "Atiode Solar Systems website with inverter bundles, pricing, benefits, and blog",
    summary:
      "A personalized eCommerce website for a top solar company in Benin City, Edo State. This website is designed to capture leads, for user to get clear pricing of the solar products and improved local Google search.",
    outcomeMetric: "4 Core Solar Bundles",
    outcomeContext: "Transparent pricing + local SEO articles",
    beforeState:
      "Prospective homeowners and businesses needed transparent inverter system options and trust before requesting an installation quote.",
    solutionBuilt: [
      "Clear inverter & battery bundle cards with pricing and Inquire Now CTAs",
      "Trust sections highlighting power reliability and cost savings",
      "Dedicated solar benefits and technical capability breakdown",
      "SEO-focused blog driving local Benin City search visibility",
    ],
    deliverables: [
      "Product & Service Website",
      "Lead Enquiry Flow",
      "Local SEO Blog",
      "Mobile Optimization",
      "Client Reviews Section",
    ],
    sampleOrderItems: [
      {
        name: "3.6kVA Hybrid Inverter / 400Ah",
        price: "₦2,600,000",
        note: "Home & office backup",
      },
      {
        name: "6kVA Hybrid Inverter / 5kWh",
        price: "₦4,000,000",
        note: "Standard residential",
      },
      {
        name: "6kVA Hybrid Inverter / 10kWh",
        price: "₦6,850,000",
        note: "Best seller package",
      },
    ],
    testimonial: {
      quote:
        "A personalized eCommerce website for a top solar company in Benin City, Edo State. This website is designed to capture leads, for user to get clear pricing of the solar products and improved local Google search.",
      author: "Project Highlight",
      role: "Atiode Solar Systems · atiodesolarsystem.com",
    },
  },
  {
    slug: "naija-bite",
    title: "Naija Bite",
    clientName: "Naija Bite Food Ordering",
    category: "E-commerce & Orders",
    industry: "Food Ordering App",
    sourceChannel: "Direct Web App",
    ribbonLabel: "WEB APP | ORDERING | VENDORS",
    ribbonBg: "bg-[#CBD5E1]",
    year: "2026",
    timeline: "14 Days",
    location: "Lagos, Nigeria",
    liveUrl: "https://food-ordering-3mtt-nextgen-frontend.onrender.com/",
    liveDomain: "food-ordering-3mtt-nextgen-frontend.onrender.com",
    image: "/image_e7ab0a13.png",
    imageAlt:
      "Naija Bite online food ordering web app landing page with vendor onboarding",
    summary:
      "Multi-vendor online food ordering platform connecting local chefs with hungry customers.",
    outcomeMetric: "Vendor + Buyer Flows",
    outcomeContext: "Dual onboarding for orders & kitchens",
    beforeState:
      "Local food vendors needed a clean digital ordering pipeline to receive orders reliably without missed messages.",
    solutionBuilt: [
      "Bold conversion hero with dual Order Now & Join as Vendor CTAs",
      "Three-pillar trust layout covering chefs, dispatch, and order tracking",
      "Fast category exploration across rice, soups, swallows, and grills",
      "Dedicated vendor sign-in and account registration flow",
    ],
    deliverables: [
      "Full Frontend Web App",
      "Vendor Onboarding UI",
      "Menu Browsing Flow",
      "Responsive Mobile Design",
      "Clean Brand Identity",
    ],
    sampleOrderItems: [
      {
        name: "Jollof Rice & Peppered Meat",
        price: "Browse Menu",
        note: "Fresh local kitchen",
      },
      { name: "Egusi Soup & Semo", price: "Hot Seller", note: "Fast dispatch" },
      {
        name: "Vendor Partner Signup",
        price: "Free Onboarding",
        note: "List your kitchen",
      },
    ],
    testimonial: {
      quote:
        "A crisp, welcoming ordering interface built to serve both everyday food buyers and partner vendors seamlessly.",
      author: "Project Highlight",
      role: "Naija Bite · 3MTT Capstone",
    },
  },
  {
    slug: "omonuwa-law",
    title: "Dr. G. I. S. Omonuwa & Co.",
    clientName: "Dr. G. I. S. Omonuwa & Co.",
    category: "Service Websites",
    industry: "Law Firm & Legal Services",
    sourceChannel: "Google & Referrals",
    ribbonLabel: "WEBSITE | APPOINTMENTS | SEO",
    ribbonBg: "bg-[#C7D2FE]",
    year: "2025",
    timeline: "12 Days",
    location: "Benin City, Nigeria",
    liveUrl: "https://omonuwa.onrender.com/",
    liveDomain: "omonuwa.onrender.com",
    image: "/image_e45a1dad.png",
    imageAlt:
      "Dr. G. I. S. Omonuwa & Co. law firm website with practice areas, team, and appointment booking",
    summary:
      "Refined corporate law firm website built for credibility, case authority, and consultations.",
    outcomeMetric: "584+ Cases Showcased",
    outcomeContext: "40 years of practice presented with authority",
    beforeState:
      "An established firm with four decades of experience needed a digital presence that reflected its reputation and made booking effortless.",
    solutionBuilt: [
      "Editorial serif design conveying instant legal authority",
      "Practice area showcase covering employment, corporate, and litigation",
      "Step-by-step How It Works consultation accordion",
      "Team profiles, client testimonials, and legal articles blog",
    ],
    deliverables: [
      "Corporate Website",
      "Appointment CTA Flow",
      "Practice Area Pages",
      "Legal Blog Setup",
      "Google Visibility Structure",
    ],
    sampleOrderItems: [
      {
        name: "Legal Consultation Booking",
        price: "Schedule",
        note: "Request initial review",
      },
      {
        name: "Corporate & Governance Advice",
        price: "Advisory",
        note: "Business legal support",
      },
      {
        name: "Employment & Civil Litigation",
        price: "Representation",
        note: "GRA, Benin City",
      },
    ],
    testimonial: {
      quote:
        "Elevates a 40-year law practice online with clear practice areas, credibility metrics, and smooth consultation booking.",
      author: "Project Highlight",
      role: "Dr. G. I. S. Omonuwa & Co.",
    },
  },
  {
    slug: "shamrock-manor",
    title: "Shamrock Manor",
    clientName: "Shamrock Manor",
    category: "Service Websites",
    industry: "Hospitality & Property",
    sourceChannel: "Google & Direct Bookings",
    ribbonLabel: "WEBSITE | HOSPITALITY | BOOKINGS",
    ribbonBg: "bg-[#99F6E4]",
    year: "2026",
    timeline: "10 Days",
    location: "Live Client Website",
    liveUrl: "https://shamrockmanortr.com/",
    liveDomain: "shamrockmanortr.com",
    image: "/image_e45a1yag.png",
    imageAlt: "Shamrock Manor live hospitality website preview card",
    summary:
      "Professional hospitality website crafted to earn guest trust and drive direct enquiries.",
    outcomeMetric: "Live Production Site",
    outcomeContext: "shamrockmanortr.com",
    beforeState:
      "Needed a polished, trustworthy online home so guests could explore the property and reach out directly with confidence.",
    solutionBuilt: [
      "Mobile-friendly presentation built for fast browsing",
      "Clear enquiry and direct booking pathways",
      "Professional visual hierarchy tailored for hospitality",
      "Search-ready structure for stronger Google visibility",
    ],
    deliverables: [
      "Custom Website",
      "Mobile Optimization",
      "Enquiry Contact Flow",
      "Domain & SSL Setup",
      "Google Search Indexing",
    ],
    sampleOrderItems: [
      {
        name: "Direct Stay Enquiry",
        price: "Live Site",
        note: "Check availability directly",
      },
      {
        name: "Guest Information Request",
        price: "Instant",
        note: "Fast response via WhatsApp",
      },
    ],
    testimonial: {
      quote:
        "Gives prospective guests a clean, reassuring first impression and a straightforward path to make direct enquiries.",
      author: "Project Highlight",
      role: "Shamrock Manor · shamrockmanortr.com",
    },
  },
];

export const SERVICE_CARDS = [
  {
    id: "get-online",
    title: "Get Online Website",
    subtitle: "For Growing Brands",
    tag: "Just Get Me Online",
    coverBg: "bg-[#ECFDF5]",
    tagBg: "bg-[#D1FAE5]",
    iconName: "rocket",
    summary:
      "A clean, credible website to get your business live and looking sharp — fast.",
    tellMeMore:
      "A focused, high-converting website built around clear messaging, speed, and instant enquiries.",
    whoIsItFor:
      "New businesses, consultants, and founders who need a strong online presence quickly.",
    whatsIncluded:
      "Custom mobile site, contact form, WhatsApp button, 1-yr domain & hosting, 5 emails.",
    timeline: "7–10 days from kickoff to launch.",
  },
  {
    id: "website-glow-up",
    title: "Website Glow-Up",
    subtitle: "For Website Owners",
    tag: "Convert Better",
    coverBg: "bg-[#F0F9FF]",
    tagBg: "bg-[#E0F2FE]",
    iconName: "sparkles",
    summary:
      "Upgrade an outdated site into a modern, fast, high-converting experience.",
    tellMeMore:
      "Fresh visual design, stronger calls-to-action, faster mobile speed, and sharper Google SEO.",
    whoIsItFor:
      "Businesses whose current site looks dated or isn’t generating enquiries.",
    whatsIncluded:
      "Full redesign, mobile optimization, SEO basics, contact form, WhatsApp integration.",
    timeline: "10–12 days.",
  },
  {
    id: "service-business",
    title: "Service Website",
    subtitle: "For Consultants & Pros",
    tag: "Lead Generator",
    coverBg: "bg-[#FEFCE8]",
    tagBg: "bg-[#FEF9C3]",
    iconName: "briefcase",
    summary:
      "Show clients exactly why you’re the trusted choice and book more enquiries.",
    tellMeMore:
      "Structured service pages, testimonials, clear pricing or process, and friction-free booking.",
    whoIsItFor:
      "Law firms, coaches, agencies, clinics, solar companies, and local service providers.",
    whatsIncluded:
      "Custom site, contact form, Google Business Profile, 5 business emails, 1-yr support.",
    timeline: "7–10 days.",
  },
  {
    id: "ecommerce-store",
    title: "Online Store",
    subtitle: "For Product Sellers",
    tag: "The Shop & Sell",
    coverBg: "bg-[#EEF2FF]",
    tagBg: "bg-[#E0E7FF]",
    iconName: "shoppingBag",
    summary:
      "Everything you need to showcase products and take secure payments online.",
    tellMeMore:
      "A smooth mobile catalog with card checkout plus quick WhatsApp order options.",
    whoIsItFor:
      "Food brands, retailers, bakeries, boutiques, skincare brands, and caterers.",
    whatsIncluded:
      "Storefront, free payment gateway setup, WhatsApp buttons, domain, hosting, emails.",
    timeline: "10–14 days.",
  },
  {
    id: "google-visibility",
    title: "Google Visibility",
    subtitle: "For Local Ranking",
    tag: "Get Found First",
    coverBg: "bg-[#ECFEFF]",
    tagBg: "bg-[#CFFAFE]",
    iconName: "mapPin",
    summary:
      "Appear cleanly on Google Search and Maps when ready buyers look for you.",
    tellMeMore:
      "Full Google Business Profile setup, local categories, search indexing, and launch guide.",
    whoIsItFor:
      "Any business that wants steady organic enquiries without relying only on ads.",
    whatsIncluded:
      "Google Business Profile, SEO meta setup, search submission, First 3 Customers guide.",
    timeline: "Included free with every build.",
  },
  {
    id: "care-support",
    title: "1-Year Care Plan",
    subtitle: "For Peace of Mind",
    tag: "Keep It Running",
    coverBg: "bg-[#F1F5F9]",
    tagBg: "bg-[#E2E8F0]",
    iconName: "shieldCheck",
    summary:
      "Ongoing updates, backups, and direct support to keep your site running smoothly.",
    tellMeMore:
      "Need price tweaks, new photos, or quick fixes? Message me directly and I handle it.",
    whoIsItFor:
      "Busy business owners who want a reliable tech partner all year.",
    whatsIncluded:
      "12 months of maintenance, security checks, backups, and direct WhatsApp support.",
    timeline: "Included free for your first year.",
  },
];

export const CLIENT_TESTIMONIALS = [
  {
    quote:
      "Built to showcase NAFDAC certification, commercial drying rates, and effortless WhatsApp orders for local and diaspora buyers.",
    author: "Emisk Foods",
    role: "Food Retail · emiskfoods.com",
    initials: "EF",
  },
  {
    quote:
      "Structured around partner credibility, active cohort enrollment, and an educational blog for food entrepreneurs.",
    author: "FDI Hub",
    role: "Innovation Hub · fdihub.ng",
    initials: "FH",
  },
  {
    quote:
      "Clear solar package pricing, trust messaging, and SEO blog content tailored for local search leads.",
    author: "Atiode Solar",
    role: "Energy · atiodesolarsystem.com",
    initials: "AS",
  },
  {
    quote:
      "An authoritative corporate law presence highlighting 40 years of practice, team profiles, and easy consultations.",
    author: "Omonuwa & Co.",
    role: "Law Firm · omonuwa.onrender.com",
    initials: "OC",
  },
  {
    quote:
      "Modern food-ordering web experience designed for fast customer checkout and simple vendor onboarding.",
    author: "Naija Bite",
    role: "Food Ordering Web App",
    initials: "NB",
  },
];
