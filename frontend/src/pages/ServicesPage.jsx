import { useState } from "react";
import {
  ArrowDown,
  Briefcase,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { Reveal } from "../components/Reveal.jsx";
import { VideoTestimonial } from "../components/VideoTestimonial.jsx";
import { TestimonialsCarousel } from "../components/TestimonialsCarousel.jsx";
import {
  buildWhatsAppUrl,
  SERVICE_CARDS,
  STUDIO_INFO,
} from "../data/studioData.js";

const ICON_MAP = {
  rocket: Rocket,
  sparkles: Sparkles,
  briefcase: Briefcase,
  shoppingBag: ShoppingBag,
  mapPin: MapPin,
  shieldCheck: ShieldCheck,
};

export function ServicesPage({ onNavigate }) {
  const [openKey, setOpenKey] = useState(null);

  const toggleRow = (cardId, field) => {
    const key = `${cardId}-${field}`;
    setOpenKey((prev) => (prev === key ? null : key));
  };

  const chatUrl = buildWhatsAppUrl(
    "Hi Stephen, I am not sure which website package fits my business best. Can we have a quick 15-minute chat?",
  );

  return (
    <div className="overflow-x-clip">
      {/* 1. Centered Clean Hero */}
      <section className="bg-gradient-to-b from-[#ECFDF5] via-[#F0FDFA] to-[#F8FAFC] py-16 text-center sm:py-20">
        <div className="mx-auto max-w-2xl px-5 sm:px-8">
          <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.25rem)] font-bold leading-none tracking-tight text-slate-950">
            Need a <span className="italic text-[#0F766E]">Website?</span>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Simple, high-converting website packages built to help you look
            professional and rank on Google.
          </p>
          <div className="mt-7 flex justify-center">
            <ArrowDown className="h-6 w-6 text-[#0F766E]" />
          </div>
        </div>
      </section>

      {/* 2. 6 Crisp Service Cards with Expandable Accordions */}
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CARDS.map((card) => {
            const Icon = ICON_MAP[card.iconName] || Rocket;
            const rows = [
              {
                field: "tellMeMore",
                label: "Tell me more",
                content: card.tellMeMore,
              },
              {
                field: "whoIsItFor",
                label: "Who is it for?",
                content: card.whoIsItFor,
              },
              {
                field: "whatsIncluded",
                label: "What's included?",
                content: card.whatsIncluded,
              },
              { field: "timeline", label: "Timeline", content: card.timeline },
            ];

            return (
              <article key={card.id} className="flex flex-col">
                {/* Clean Typographic Cover Card */}
                <div
                  className={`flex aspect-[4/3.6] flex-col items-center justify-center rounded-2xl border border-slate-200/80 p-6 text-center transition-transform duration-200 hover:-translate-y-1 ${card.coverBg}`}
                >
                  <p className="font-display text-3xl font-bold leading-[1.08] tracking-tight text-[#0F766E]">
                    {card.title}
                  </p>
                  <span className="mt-4 inline-block rounded-full border border-slate-900/20 px-4 py-1 text-xs font-medium italic text-slate-700">
                    {card.subtitle}
                  </span>
                </div>

                {/* Pill Tag */}
                <div className="mt-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold text-slate-900 ${card.tagBg}`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#0F766E]" />
                    <span>{card.tag}</span>
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {card.summary}
                </p>

                {/* Accordion Rows */}
                <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                  {rows.map((row) => {
                    const rowKey = `${card.id}-${row.field}`;
                    const isOpen = openKey === rowKey;
                    return (
                      <div key={row.field}>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleRow(card.id, row.field)}
                          className="flex w-full items-center justify-between py-3 text-left text-sm font-display font-bold italic text-slate-900 transition-colors hover:text-[#0F766E]"
                        >
                          <span>{row.label}</span>
                          {isOpen ? (
                            <Minus className="h-4 w-4 shrink-0 text-[#0F766E]" />
                          ) : (
                            <Plus className="h-4 w-4 shrink-0 text-slate-500" />
                          )}
                        </button>
                        {isOpen && (
                          <p className="pb-3 text-xs leading-relaxed text-slate-600">
                            {row.content}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Circular Portrait Callout */}
      <Reveal>
        <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-12">
            <div className="flex justify-center sm:col-span-5">
              <div className="h-60 w-60 overflow-hidden rounded-full border-8 border-white bg-slate-100 shadow-xl sm:h-64 sm:w-64">
                <img
                  src={STUDIO_INFO.profileImage}
                  alt="Stephen Obayuwana"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="text-center sm:col-span-7 sm:text-left">
              <h2 className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-bold italic leading-[1.12] text-slate-950">
                Not sure what website package is right for you?
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Have a{" "}
                <span className="font-semibold text-slate-900">
                  free 15-minute chat
                </span>{" "}
                with me for honest clarity and recommendations.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                <a
                  href={chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#0F766E] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Chat With Me on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate({ page: "start-project" })}
                  className="inline-flex min-h-[46px] items-center rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
                >
                  Start a Project
                </button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/*  Client Video Testimonial */}
      <Reveal>
        <VideoTestimonial onNavigate={onNavigate} />
      </Reveal>

      {/* 4. Testimonials */}
      <Reveal>
        <TestimonialsCarousel />
      </Reveal>
    </div>
  );
}
