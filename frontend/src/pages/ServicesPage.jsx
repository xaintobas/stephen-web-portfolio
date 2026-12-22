import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Reveal } from "../components/Reveal.jsx";
import { VideoTestimonial } from "../components/VideoTestimonial.jsx";

import {
  buildWhatsAppUrl,
  NINE_DELIVERABLES,
  STUDIO_INFO,
} from "../data/studioData.js";

const CORE_PACKAGES = [
  {
    id: "service-website",
    label: "For Pros & Firms",
    name: "Service Website",
    timeline: "7–10 days",
    tagline: "Look credible, rank on Google, and book more enquiries.",
    features: [
      "Custom mobile-first website",
      "Lead-capture contact form",
      "WhatsApp enquiry buttons",
      "Google Business Profile setup",
    ],
    preset: "Service Websites",
    featured: false,
  },
  {
    id: "online-store",
    label: "For Product Brands",
    name: "Online Store",
    timeline: "10–14 days",
    tagline: "Showcase products and take card or WhatsApp orders smoothly.",
    features: [
      "Clean mobile product catalog",
      "Payment gateway setup",
      "One-tap WhatsApp ordering",
      "Google Business Profile setup",
    ],
    preset: "E-commerce & Orders",
    featured: true,
  },
];

const STEPS = [
  { num: "01.", title: "Quick Chat", note: "Tell me your business & goals." },
  {
    num: "02.",
    title: "Design & Build",
    note: "Clean, fast, mobile-ready site.",
  },
  { num: "03.", title: "Launch", note: "Live with 1-year support." },
];

export function ServicesPage({ onNavigate }) {
  const chatUrl = buildWhatsAppUrl(
    "Hi Stephen, I checked your Services page and want help picking the right website.",
  );

  return (
    <div className="overflow-x-clip">
      {/* 1. Clean Hero */}
      <section className="bg-linear-to-b from-[#ECFDF5] via-[#F0FDFA] to-[#F8FAFC] py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.25rem)] font-bold leading-none tracking-tight text-slate-950">
            Need a <span className="italic text-[#0F766E]">Website?</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Simple, high-converting website packages built to help you look
            professional and rank on Google.
          </p>
        </div>
      </section>

      {/* 2. Two Core Options Side-by-Side */}
      <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {CORE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`flex flex-col justify-between rounded-2xl p-7 transition-transform duration-200 hover:-translate-y-1 sm:p-8 ${
                pkg.featured
                  ? "card-shadow border-2 border-[#0F172A] bg-[#0F766E] text-white"
                  : "card-shadow-sm border-2 border-[#0F172A] bg-white text-slate-950"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      pkg.featured ? "text-teal-100" : "text-[#0F766E]"
                    }`}
                  >
                    {pkg.label}
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      pkg.featured ? "text-teal-100/90" : "text-slate-500"
                    }`}
                  >
                    {pkg.timeline}
                  </span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold italic">
                  {pkg.name}
                </h2>
                <p
                  className={`mt-2 text-sm ${
                    pkg.featured ? "text-teal-50/95" : "text-slate-600"
                  }`}
                >
                  {pkg.tagline}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-current/15 pt-5 text-sm font-medium">
                  {pkg.features.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check
                        className={`h-4 w-4 shrink-0 ${
                          pkg.featured ? "text-teal-200" : "text-[#0F766E]"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: "start-project", presetType: pkg.preset })
                }
                className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors ${
                  pkg.featured
                    ? "bg-white text-[#0F766E] hover:bg-teal-50"
                    : "bg-[#0F766E] text-white hover:bg-[#115E59]"
                }`}
              >
                <span>Start {pkg.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. All 9 Free Essentials (flat, zero accordions) */}
      {/* <Reveal>
        <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
            <h2 className="font-display text-2xl font-bold italic text-slate-950 sm:text-3xl">
              Included Free in Both
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {NINE_DELIVERABLES.map((item) => (
                <div key={item.number} className="flex items-start gap-2.5">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {item.number}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-950">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">{item.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal> */}
      <Reveal>
        {/* 6. Bold Teal Band: Clean 9-Deliverable Grid (matches "Happy Brands" cadence) */}
        <section className="bg-gradient-to-br from-[#0F766E] to-[#115E59] py-16 text-white sm:py-20">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-teal-50">
              Included Free
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold italic leading-[1.1] tracking-tight text-white">
              What You Get<span className="text-teal-300">.</span>
            </h2>
            <p className="mt-2 text-sm text-teal-50/90 sm:text-base">
              Everything included to look professional and win customers online.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {NINE_DELIVERABLES.map((item) => (
                <div
                  key={item.number}
                  className="flex flex-col justify-between rounded-xl bg-white p-5 text-slate-950 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 4. 3-Step Process Strip */}
      {/* <Reveal>
        <section className="mx-auto max-w-5xl px-5 py-8 sm:px-8 sm:py-10">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-[#F0FDFA] p-6"
              >
                <p className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                  {step.num}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold italic text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">{step.note}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal> */}

      {/*  Client Video Testimonial */}
      <Reveal>
        <VideoTestimonial onNavigate={onNavigate} />
      </Reveal>

      {/* Compact Closing Callout */}
      <Reveal>
        <section className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-16">
          <div className="flex flex-col items-center gap-6 rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:flex-row sm:p-8 sm:text-left">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-teal-50 bg-slate-100">
              <img
                src={STUDIO_INFO.profileImage}
                alt="Stephen Obayuwana"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex-1">
              <h2 className="font-display text-2xl font-bold italic text-slate-950">
                Not sure which fits?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Book a free 15-min WhatsApp chat.
              </p>
            </div>

            <a
              href={chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0F766E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
