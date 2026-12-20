import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CLIENT_TESTIMONIALS } from "../data/studioData.js";

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = CLIENT_TESTIMONIALS.length;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  // Rotate array so activeIndex starts first on desktop 3-up view
  const ordered = [
    ...CLIENT_TESTIMONIALS.slice(activeIndex),
    ...CLIENT_TESTIMONIALS.slice(0, activeIndex),
  ];

  return (
    <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
            Live Builds
          </span>
          <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold italic leading-[1.1] tracking-tight text-slate-950">
            Featured Work
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F766E] text-white transition-colors hover:bg-[#115E59]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next testimonial"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F766E] text-white transition-colors hover:bg-[#115E59]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {ordered.slice(0, 3).map((item) => (
          <article
            key={item.author}
            className="card-shadow-sm flex flex-col justify-between rounded-2xl border-2 border-[#0F172A] bg-white p-6 transition-transform duration-200 hover:-translate-y-1"
          >
            <div>
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F766E] font-display text-sm font-bold italic text-white">
                  {item.initials}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-base font-bold italic text-slate-950">
                    {item.author}
                  </p>
                  <p className="truncate text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    {item.role}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">
                {item.quote}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2">
        {CLIENT_TESTIMONIALS.map((item, idx) => (
          <button
            key={item.author}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Show testimonial from ${item.author}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === activeIndex
                ? "w-6 bg-[#0F766E]"
                : "w-2.5 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
