import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { ProjectVisual } from '@/src/components/ProjectVisual.jsx';
import { Reveal } from '@/src/components/Reveal.jsx';
import {
  buildWhatsAppUrl,
  NINE_DELIVERABLES,
  PROJECTS,
  STUDIO_INFO,
} from '@/src/data/studioData.js';

const AUDIENCE_QUADRANTS = [
  {
    title: 'Instagram & TikTok Sellers',
    description:
      'Stop replying “DM for price” all evening. Give followers one trusted website where they can browse, pay, or tap WhatsApp to order.',
    cta: 'Upgrade My Store',
    preset: 'Product Sellers',
    surfaceClass: 'bg-[#ECFDF5] border-emerald-200/80',
  },
  {
    title: 'Consultants & Coaches',
    description:
      'Look credible the moment prospects click your bio. Present your packages clearly and capture bookings via WhatsApp or your contact form.',
    cta: 'Build My Site',
    preset: 'Consultants & Services',
    surfaceClass: 'bg-[#F0F9FF] border-sky-200/80',
  },
  {
    title: 'WhatsApp & Facebook Vendors',
    description:
      'Turn daily status views and marketplace posts into an organized catalog with custom business emails and Google search visibility.',
    cta: 'Move Beyond DMs',
    preset: 'Food & Hospitality',
    surfaceClass: 'bg-[#FEFCE8] border-amber-200/80',
  },
  {
    title: 'Local Service Providers',
    description:
      'Rank when locals search Google Maps for what you do, with a verified Google Business Profile and instant WhatsApp quote buttons.',
    cta: 'Get Found on Google',
    preset: 'Consultants & Services',
    surfaceClass: 'bg-[#F1F5F9] border-slate-200',
  },
];

const DELIVERABLE_CARD_STYLES = [
  'bg-[#F8FAFC] border-slate-200 md:-rotate-1',
  'bg-[#ECFDF5] border-emerald-200/80 md:rotate-1',
  'bg-[#FEFCE8] border-amber-200/80 md:-rotate-1',
  'bg-[#F0F9FF] border-sky-200/80 md:rotate-1',
  'bg-[#F8FAFC] border-slate-200 md:-rotate-1',
  'bg-[#ECFDF5] border-emerald-200/80 md:rotate-1',
  'bg-[#F0F9FF] border-sky-200/80 md:-rotate-1',
  'bg-[#FEFCE8] border-amber-200/80 md:rotate-1',
  'bg-[#F1F5F9] border-slate-200 md:-rotate-1',
];

export function HomePage({ onNavigate }) {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const spotlightProject = PROJECTS[spotlightIndex];
  const heroWhatsAppUrl = buildWhatsAppUrl(
    'Hi Stephen, I currently sell on social media and want to turn my business into a professional website.'
  );

  const prevSpotlight = () => {
    setSpotlightIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const nextSpotlight = () => {
    setSpotlightIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const prevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const nextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % PROJECTS.length);
  };

  const visibleTestimonials = [
    PROJECTS[testimonialIndex % PROJECTS.length],
    PROJECTS[(testimonialIndex + 1) % PROJECTS.length],
    PROJECTS[(testimonialIndex + 2) % PROJECTS.length],
  ];

  return (
    <div>
      {/* 1. Hero Band: Deep Midnight Teal-Navy Canvas with Tilted Real Profile Portrait */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#132A2E] to-[#0B2228] text-white">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 sm:px-8 sm:pt-20 sm:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="animate-hero-stagger-1 text-sm font-medium text-teal-300">
                Website Design &amp; WhatsApp Commerce
              </p>
              <h1 className="animate-hero-stagger-1 mt-3 font-display text-[clamp(2.35rem,4.5vw,3.9rem)] font-bold leading-[1.06] tracking-tight text-white">
                I Design &amp; Build Websites That Get{' '}
                <span className="italic text-teal-300">Constant Orders.</span>
              </h1>
              <p className="animate-hero-stagger-2 mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Hi! I’m Stephen, a freelance website designer and developer. I turn your
                Facebook, Instagram, WhatsApp, or TikTok business into a professional mobile-friendly
                website with WhatsApp ordering, online payments, and Google visibility.
              </p>

              <div className="animate-hero-stagger-3 mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'start-project' })}
                  className="group inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-50"
                >
                  <span>Let’s Create Your Site</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate({ page: 'portfolio' })}
                  className="inline-flex min-h-[46px] items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10"
                >
                  <span>Take Me to Portfolio</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
              </div>

              <div className="animate-hero-stagger-3 mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-300">
                <span className="font-medium text-white">Built for sellers on:</span>
                <span>Facebook</span>
                <span aria-hidden="true">·</span>
                <span>Instagram</span>
                <span aria-hidden="true">·</span>
                <span>WhatsApp</span>
                <span aria-hidden="true">·</span>
                <span>TikTok</span>
              </div>
            </div>

            {/* Tilted Animated Real Profile Portrait Frame */}
            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <div className="group relative w-full max-w-[360px]">
                <div className="animate-float-portrait overflow-hidden rounded-3xl border-4 border-white/20 bg-gradient-to-b from-slate-200 to-white shadow-2xl transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.02]">
                  <img
                    src={STUDIO_INFO.profileImage}
                    alt="Stephen, freelance website designer and developer"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/4.6] w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Spotlight Testimonial + Client Site Slider */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#0F766E]">
                Client Story · {spotlightProject.industry}
              </p>
              <p className="mt-2 font-mono text-xs font-medium text-slate-500 tabular-nums">
                {spotlightProject.testimonial.author} — {spotlightProject.testimonial.role}
              </p>
              <blockquote className="mt-4 font-display text-xl font-medium leading-relaxed text-slate-900 sm:text-2xl">
                “{spotlightProject.testimonial.quote}”
              </blockquote>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'project', slug: spotlightProject.slug })
                  }
                  className="group inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#0F766E] transition-colors hover:text-[#115E59]"
                >
                  <span>View {spotlightProject.title} Case Study</span>
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1" />
                </button>
                <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
                  {spotlightProject.outcomeMetric}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: 'project', slug: spotlightProject.slug })
                  }
                  className="block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl"
                >
                  <ProjectVisual project={spotlightProject} aspectClass="aspect-[4/3]" />
                </button>

                {/* Interactive Slider Controls */}
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    aria-label="Previous featured project"
                    onClick={prevSpotlight}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>

                  <div className="flex items-center gap-2">
                    {PROJECTS.map((proj, idx) => (
                      <button
                        key={proj.slug}
                        type="button"
                        aria-label={`Show ${proj.title}`}
                        onClick={() => setSpotlightIndex(idx)}
                        className={`h-2 rounded-full transition-all duration-200 ${
                          idx === spotlightIndex
                            ? 'w-6 bg-[#0F766E]'
                            : 'w-2 bg-slate-300 hover:bg-slate-400'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    aria-label="Next featured project"
                    onClick={nextSpotlight}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:text-slate-950"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Continuous Portfolio Showcase Strip */}
      <section className="overflow-hidden border-t border-b border-slate-200 bg-white py-12">
        <div className="mx-auto mb-6 flex max-w-6xl items-center justify-between px-5 sm:px-8">
          <p className="text-sm font-semibold text-slate-900">
            Recent Client Websites — Click Any Preview to Inspect
          </p>
          <button
            type="button"
            onClick={() => onNavigate({ page: 'portfolio' })}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F766E] hover:text-[#115E59]"
          >
            <span>All 6 Projects</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="marquee-container relative w-full overflow-hidden">
          <div className="animate-marquee flex w-max gap-6 px-4">
            {[...PROJECTS, ...PROJECTS].map((project, idx) => (
              <button
                key={`${project.slug}-${idx}`}
                type="button"
                onClick={() => onNavigate({ page: 'project', slug: project.slug })}
                className="group w-[300px] shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 text-left transition-transform duration-300 hover:-translate-y-1 hover:border-slate-300 sm:w-[340px]"
              >
                <ProjectVisual project={project} aspectClass="aspect-[4/3]" />
                <div className="flex items-center justify-between bg-white px-4 py-3">
                  <div className="min-w-0 pr-2">
                    <p className="truncate font-display text-sm font-bold text-slate-950">
                      {project.title}
                    </p>
                    <p className="truncate text-xs text-slate-500">{project.industry}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0F766E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. "This Is For You If..." 5-Tile Bento Showcase flanking Stephen's Desk Photo */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0F766E]">Who I Work With</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              This Is For You If…
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
            {/* Left 2 Quadrant Cards */}
            <div className="flex flex-col justify-between gap-6">
              {AUDIENCE_QUADRANTS.slice(0, 2).map((item) => (
                <div
                  key={item.title}
                  className={`flex flex-1 flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${item.surfaceClass}`}
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'start-project', presetType: item.preset })
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Real Workspace Photo of Stephen */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <img
                src={STUDIO_INFO.deskImage}
                alt="Stephen at his studio desk with his laptop building client websites"
                referrerPolicy="no-referrer"
                className="h-full min-h-[380px] w-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>

            {/* Right 2 Quadrant Cards */}
            <div className="flex flex-col justify-between gap-6">
              {AUDIENCE_QUADRANTS.slice(2, 4).map((item) => (
                <div
                  key={item.title}
                  className={`flex flex-1 flex-col justify-between rounded-2xl border p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-md ${item.surfaceClass}`}
                >
                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ page: 'start-project', presetType: item.preset })
                      }
                      className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. "What You Get When You Buy From Me" — Tactile Tilted Editorial Cards */}
      <section className="border-t border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#0F766E]">What You Get</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                  Everything Included When You Buy From Me
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate({ page: 'services' })}
                className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#0F766E] hover:text-[#115E59]"
              >
                <span>See Full Package Details</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {NINE_DELIVERABLES.map((item, idx) => (
                <div
                  key={item.number}
                  className={`rounded-2xl border p-6 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:-translate-y-1.5 hover:shadow-lg ${
                    DELIVERABLE_CARD_STYLES[idx % DELIVERABLE_CARD_STYLES.length]
                  }`}
                >
                  <p className="font-mono text-xs font-semibold text-[#0F766E] tabular-nums">
                    {item.number}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.summary}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Client Stories Carousel ("From Business Owners") */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#0F766E]">Testimonials</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                From Business Owners I’ve Helped
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous testimonials"
                onClick={prevTestimonial}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F766E] text-white transition-colors hover:bg-[#115E59]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonials"
                onClick={nextTestimonial}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F766E] text-white transition-colors hover:bg-[#115E59]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleTestimonials.map((proj) => (
              <article
                key={proj.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div>
                  <div className="border-b border-slate-100 pb-4">
                    <p className="font-display text-base font-bold text-slate-950">
                      {proj.testimonial.author}
                    </p>
                    <p className="text-xs text-slate-500">{proj.testimonial.role}</p>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{proj.testimonial.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                    {proj.outcomeMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'project', slug: proj.slug })}
                    className="text-xs font-semibold text-slate-950 underline decoration-slate-300 underline-offset-4 hover:text-[#0F766E]"
                  >
                    View Project
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Carousel Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {PROJECTS.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                aria-label={`Jump to testimonial ${idx + 1}`}
                onClick={() => setTestimonialIndex(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  idx === testimonialIndex
                    ? 'w-6 bg-[#0F766E]'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </section>

      {/* 7. Final Conversion Strip */}
      <section className="mx-auto max-w-6xl px-5 pb-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-slate-950 sm:text-3xl">
                Ready to Turn Social Followers Into Paying Website Customers?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Get your custom mobile-friendly website, 5 business emails, 1-year domain &amp;
                hosting in your name, WhatsApp buttons, and Google Business Profile.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'start-project' })}
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>WhatsApp Stephen</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
