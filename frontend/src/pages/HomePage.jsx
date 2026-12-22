import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Megaphone,
  Palette,
  ShoppingBag,
  Users,
} from "lucide-react";
import { PromiseGrid } from "../components/PromiseGrid.jsx";
import { ProjectVisual } from "../components/ProjectVisual.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { VideoTestimonial } from "../components/VideoTestimonial.jsx";
import { TestimonialsCarousel } from "../components/TestimonialsCarousel.jsx";
import {
  NINE_DELIVERABLES,
  PROJECTS,
  STUDIO_INFO,
} from "../data/studioData.js";

const AUDIENCE_LEFT = [
  {
    icon: Palette,
    title: "Growing Brands",
    body: "Your business is great, but your website doesn’t reflect your quality yet.",
    cta: "Let’s Fix That",
    bg: "bg-[#ECFDF5]",
    preset: "Service Websites",
  },
  {
    icon: ShoppingBag,
    title: "Online Stores",
    body: "You want a smooth storefront where buyers browse and pay with zero friction.",
    cta: "Let’s Upgrade It",
    bg: "bg-[#FEFCE8]",
    preset: "E-commerce & Orders",
  },
];

const AUDIENCE_RIGHT = [
  {
    icon: Megaphone,
    title: "Personal Brand",
    body: "Generic templates don’t do you justice — you need a site that builds authority.",
    cta: "Let’s Launch It",
    bg: "bg-[#F0F9FF]",
    preset: "Service Websites",
  },
  {
    icon: Users,
    title: "Service Providers",
    body: "Show ready-to-buy clients on Google why you’re the obvious choice.",
    cta: "Let’s Build It",
    bg: "bg-[#EEF2FF]",
    preset: "Service Websites",
  },
];

export function HomePage({ onNavigate }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const spotlightProjects = PROJECTS.slice(4, 6);
  const activeSpotlight = spotlightProjects[spotlightIndex];

  const prevSpotlight = () =>
    setSpotlightIndex(
      (i) => (i - 1 + spotlightProjects.length) % spotlightProjects.length,
    );
  const nextSpotlight = () =>
    setSpotlightIndex((i) => (i + 1) % spotlightProjects.length);

  const marqueeProjects = [...PROJECTS, ...PROJECTS];

  return (
    <div className="overflow-x-clip">
      {/* 1. Bold Emerald-Teal Hero Band */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#115E59] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="animate-hero-stagger-1 font-display text-[clamp(2.65rem,5.4vw,4.5rem)] font-bold italic leading-[1.03] tracking-tight text-white">
              I Design &amp; Build
              <br />
              High Converting
              <br />
              Websites.
            </h1>

            <p className="animate-hero-stagger-2 mt-5 max-w-lg text-base leading-relaxed text-teal-50/95 sm:text-lg">
              Hi! I’m Stephen — a web designer and developer building fast,
              professional websites that rank on Google and turn visitors into
              customers.
            </p>

            <div className="animate-hero-stagger-3 mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate({ page: "start-project" })}
                className="group inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full border-2 border-white bg-transparent px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#0F766E]"
              >
                <span>Let’s Create Your Site</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0F766E] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ page: "portfolio" })}
                className="group inline-flex min-h-[48px] items-center gap-2.5 whitespace-nowrap rounded-full border border-white/50 bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span>Take Me to Portfolio</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 text-[#0F766E] transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

            <div className="animate-hero-stagger-3 mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold tracking-wide text-teal-100/90">
              <span>Google Visibility</span>
              <span aria-hidden="true">·</span>
              <span>Mobile-First Design</span>
              <span aria-hidden="true">·</span>
              <span>1-Year Support Included</span>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="animate-float-portrait card-shadow-teal w-full max-w-[340px] overflow-hidden rounded-[2rem] border-4 border-white bg-gradient-to-b from-slate-100 to-white">
              <img
                src={STUDIO_INFO.profileImage}
                alt="Stephen Obayuwana, web designer and developer"
                referrerPolicy="no-referrer"
                className="aspect-[4/4.3] w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Spotlight Testimonial + Tilted Laptop Mockup Slider */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-[#0F766E] px-4 py-1.5 text-xs font-semibold text-white">
                {activeSpotlight.outcomeMetric}
              </span>
              <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#0F766E]">
                {activeSpotlight.testimonial.author} ·{" "}
                {activeSpotlight.testimonial.role}
              </p>
              <blockquote className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg">
                “{activeSpotlight.testimonial.quote}”
              </blockquote>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: "project", slug: activeSpotlight.slug })
                }
                className="group mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F766E]"
              >
                <span>View Case Study</span>
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F766E] text-white transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>

            <div className="lg:col-span-6">
              <div className="rotate-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl transition-transform duration-300 hover:rotate-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: "project", slug: activeSpotlight.slug })
                  }
                  className="group block w-full text-left"
                >
                  <ProjectVisual
                    project={activeSpotlight}
                    aspectClass="aspect-[4/3]"
                  />
                </button>
              </div>

              <div className="mt-5 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevSpotlight}
                  aria-label="Previous featured project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2">
                  {spotlightProjects.map((proj, idx) => (
                    <button
                      key={proj.slug}
                      type="button"
                      onClick={() => setSpotlightIndex(idx)}
                      aria-label={`View ${proj.title}`}
                      className={`h-2.5 rounded-full transition-all ${
                        idx === spotlightIndex
                          ? "w-5 bg-[#0F766E]"
                          : "w-2.5 bg-slate-300 hover:bg-slate-400"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={nextSpotlight}
                  aria-label="Next featured project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 3. Horizontal Project Showcase Strip */}
      <section
        aria-label="Project showcase"
        className="marquee-container overflow-hidden pb-12"
      >
        <div className="animate-marquee flex w-max gap-5 px-4">
          {marqueeProjects.map((project, idx) => (
            <button
              key={`${project.slug}-${idx}`}
              type="button"
              onClick={() =>
                onNavigate({ page: "project", slug: project.slug })
              }
              className="group w-[300px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[360px]"
            >
              <ProjectVisual project={project} aspectClass="aspect-[4/3]" />
            </button>
          ))}
        </div>
      </section>

      {/* 4. "This Is For You If..." 4 Cards + Center Portrait */}
      <Reveal>
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div>
            <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
              Who I Work With
            </span>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold italic leading-[1.1] tracking-tight text-slate-950">
              This Is For You If...
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
            {/* Left 2 cards */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-4">
              {AUDIENCE_LEFT.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`flex flex-1 flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1 ${card.bg}`}
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold italic text-slate-950">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {card.body}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: "start-project",
                          presetType: card.preset,
                        })
                      }
                      className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                    >
                      <span>{card.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Center Photo */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm lg:col-span-4">
              <img
                src={STUDIO_INFO.deskImage}
                alt="Stephen at his workspace building a client website"
                referrerPolicy="no-referrer"
                className="h-full min-h-[340px] w-full object-cover"
              />
            </div>

            {/* Right 2 cards */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-4">
              {AUDIENCE_RIGHT.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`flex flex-1 flex-col justify-between rounded-2xl p-6 transition-transform duration-200 hover:-translate-y-1 ${card.bg}`}
                  >
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-slate-900 shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-xl font-bold italic text-slate-950">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {card.body}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: "start-project",
                          presetType: card.preset,
                        })
                      }
                      className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                    >
                      <span>{card.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* 5. "My Promise to You..." Tilted Pastel Grid */}
      <Reveal>
        <PromiseGrid />
      </Reveal>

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

      {/* Client Video Testimonial */}
      <Reveal>
        <VideoTestimonial onNavigate={onNavigate} />
      </Reveal>

      {/* 7. "From The Brands" Testimonials Carousel */}
      {/* <Reveal>
        <TestimonialsCarousel />
      </Reveal> */}
    </div>
  );
}
