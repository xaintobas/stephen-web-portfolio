import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  NINE_DELIVERABLES,
  SERVICE_PACKAGES,
} from '@/src/data/studioData.js';

const FAQS = [
  {
    q: 'Do I really own my domain and hosting?',
    a: 'Yes, 100%. Your domain name and hosting plan are registered in your own name and email address—not locked inside my agency account. Your first year is included free.',
  },
  {
    q: 'How does WhatsApp ordering work if I also want online payments?',
    a: 'We can include both! Customers ready to pay immediately can check out via card or bank transfer using the payment gateway, while customers who have sizing, delivery, or custom questions can tap the WhatsApp button on any page with their item pre-filled.',
  },
  {
    q: 'What happens after the first year of free hosting and support?',
    a: 'Before your 1-year anniversary, I remind you cleanly with zero surprise charges. You simply renew your domain & hosting directly at standard provider rates (or opt into an optional ongoing care plan).',
  },
  {
    q: 'What is inside the free "Get Your First 3 Customers From Your Website" guide?',
    a: 'It is a practical checklist written specifically for Facebook, Instagram, TikTok, and WhatsApp sellers—showing exact bio links, status announcements, and Google Business Profile steps to turn followers into your first three website orders.',
  },
];

export function ServicesPage({ onNavigate }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Header */}
      <div className="max-w-3xl border-b border-slate-200 pb-10">
        <p className="text-sm font-medium text-[#0F766E]">Services &amp; Deliverables</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-slate-950">
          One Complete Website System for Social Sellers &amp; Consultants
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
          I don’t just hand over an empty webpage. Every build includes your domain, hosting,
          business emails, WhatsApp order buttons, Google Business Profile, and a full year of
          support so you start getting real orders and enquiries.
        </p>
      </div>

      {/* 2 Tailored Tracks */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {SERVICE_PACKAGES.map((pkg, idx) => (
          <div
            key={pkg.id}
            className={`flex flex-col justify-between rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
              idx === 1
                ? 'border-slate-800 bg-[#0F172A] text-white'
                : 'border-slate-200 bg-white text-slate-950'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-4">
                <span
                  className={`text-xs font-medium ${
                    idx === 1 ? 'text-teal-300' : 'text-[#0F766E]'
                  }`}
                >
                  {pkg.audience}
                </span>
                <span
                  className={`font-mono text-xs tabular-nums ${
                    idx === 1 ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {pkg.turnaround}
                </span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold">{pkg.name}</h2>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  idx === 1 ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {pkg.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-current/10 pt-6">
                {pkg.highlights.map((line) => (
                  <li
                    key={line}
                    className={`flex items-start gap-2.5 text-sm ${
                      idx === 1 ? 'text-slate-200' : 'text-slate-700'
                    }`}
                  >
                    <Check
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        idx === 1 ? 'text-teal-300' : 'text-[#0F766E]'
                      }`}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-current/10 pt-6">
              <p
                className={`text-xs font-medium ${
                  idx === 1 ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                Ideal for: {pkg.recommendedFor.join(' · ')}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'start-project',
                      presetType:
                        pkg.id === 'social-storefront'
                          ? 'Product Sellers'
                          : 'Consultants & Services',
                    })
                  }
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  <span>Start With This Setup</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Hi Stephen, I'd like to ask about the "${pkg.name}" package for my business.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
                    idx === 1
                      ? 'border-white/20 bg-white/5 text-white hover:bg-white/10'
                      : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Complete 9-Item Breakdown */}
      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">All 9 Deliverables Included</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Detailed Breakdown of What You Receive
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {NINE_DELIVERABLES.map((item) => (
            <div key={item.number} className="border-t border-slate-200 pt-5">
              <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                {item.number}
              </p>
              <h3 className="mt-2 font-display text-lg font-semibold text-slate-950">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-sm font-medium text-[#0F766E]">Common Questions</p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
            Clear Answers Before You Start
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Have a specific question about your business or payment gateway availability? Message me
            directly on WhatsApp.
          </p>
        </div>

        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white lg:col-span-8">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={faq.q} className="px-6 py-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-base font-semibold text-slate-950">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
