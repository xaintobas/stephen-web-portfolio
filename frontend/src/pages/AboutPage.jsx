import { ArrowRight, MessageCircle } from 'lucide-react';
import { Reveal } from '@/src/components/Reveal.jsx';
import { buildWhatsAppUrl, STUDIO_INFO } from '@/src/data/studioData.js';

const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Discovery & Social Audit',
    description:
      'We review your Facebook, Instagram, WhatsApp, or TikTok pages together so I understand your products, prices, and the exact questions buyers ask in your DMs.',
  },
  {
    step: '02.',
    title: 'Custom Design & Mobile Build',
    description:
      'I design and build a clean, fast website tailored to mobile shoppers—structuring your catalog, service packages, contact form, and WhatsApp Order/Enquiry buttons.',
  },
  {
    step: '03.',
    title: 'Domain, Emails, Payments & Google Setup',
    description:
      'Your domain and hosting are registered in your own name. I set up up to 5 business emails, configure your payment gateway (if needed), and build your Google Business Profile.',
  },
  {
    step: '04.',
    title: 'Launch Playbook & 1-Year Support',
    description:
      'You receive my "Get Your First 3 Customers From Your Website" guide plus 12 months of direct WhatsApp support and maintenance so your site stays sharp and up to date.',
  },
];

export function AboutPage({ onNavigate }) {
  const whatsappUrl = buildWhatsAppUrl(
    'Hi Stephen, I read your About page and would like to discuss building a website for my business.'
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Split Profile Section */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-100 to-white shadow-sm">
            <img
              src={STUDIO_INFO.profileImage}
              alt="Stephen, freelance website designer and developer"
              referrerPolicy="no-referrer"
              className="h-full min-h-[360px] w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium text-[#0F766E]">About Me</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-tight text-slate-950">
            I Help Hard-Working Social Sellers Build a Home They Actually Own.
          </h1>
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600">
            <p>
              I’m Stephen, a freelance website designer and developer. Over the past few years, I
              kept seeing talented business owners, consultants, bakers, boutique founders, and
              service providers doing impressive work on Facebook, Instagram, WhatsApp, and
              TikTok—yet losing sales because they didn’t have a real website.
            </p>
            <p>
              Customers want to check prices quickly, read about what they’re buying, see you on
              Google Maps, and either pay right away or message you on WhatsApp with zero friction.
              And when you reply from a custom business email instead of a generic Gmail, buyers
              trust you immediately.
            </p>
            <p>
              That is why I created an all-in-one launch package with zero technical headaches: you
              get full ownership of your domain and hosting in your name, payments, Google Business
              Profile, WhatsApp buttons on every page, and a full year of my direct support.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'start-project' })}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
              <span>Message Me on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <Reveal>
        <section className="mt-16 grid grid-cols-1 gap-6 border-t border-slate-200 pt-14 md:grid-cols-3">
          <div>
            <p className="font-mono text-xs font-medium text-[#0F766E]">01. Ownership</p>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-950">
              Registered in Your Name
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              I never hold your domain or hosting hostage. Everything is registered under your legal
              name and email from day one.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-[#0F766E]">02. Practicality</p>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-950">
              Built Around WhatsApp &amp; Mobile
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Your audience already lives on their phones and WhatsApp. Your website connects
              directly to those habits instead of fighting them.
            </p>
          </div>
          <div>
            <p className="font-mono text-xs font-medium text-[#0F766E]">03. Follow-Through</p>
            <h2 className="mt-2 font-display text-xl font-bold text-slate-950">
              Guided to Your First Customers
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Launching a site is step one. My included launch guide and 1-year support help you
              turn existing followers and Google searches into paying orders.
            </p>
          </div>
        </section>
      </Reveal>

      {/* How We Work Together + Desk Photo */}
      <Reveal>
        <section className="mt-16 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#0F766E]">How It Works</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              From Social Media DMs to a Live Website in 4 Clear Steps
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="border-t border-slate-200 pt-4">
                  <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                    {item.step}
                  </p>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 lg:col-span-5">
            <img
              src={STUDIO_INFO.deskImage}
              alt="Stephen working at his desk on a client website"
              referrerPolicy="no-referrer"
              className="h-full min-h-[300px] w-full object-cover"
            />
          </div>
        </section>
      </Reveal>
    </div>
  );
}
