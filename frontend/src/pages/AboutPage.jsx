import { ArrowRight, Check, X } from "lucide-react";
import { PromiseGrid } from "../components/PromiseGrid.jsx";
import { ProjectVisual } from "../components/ProjectVisual.jsx";
import { Reveal } from "../components/Reveal.jsx";
import { PROJECTS, STUDIO_INFO } from "../data/studioData.js";

const GREAT_FIT = [
  "You want a website that looks sharp and turns visitors into buyers.",
  "You want to show up on Google when customers search for your service.",
  "You prefer a simple, fast process without confusing tech jargon.",
  "You want full ownership of your domain, hosting, and business emails.",
];

const NOT_BEST_FIT = [
  "You only care about cheap templates over real results.",
  "You want a website that sits online with no enquiry flow.",
  "You prefer micromanaging every tiny layout pixel.",
  "You aren’t ready to grow your online credibility yet.",
];

export function AboutPage({ onNavigate }) {
  const featured = PROJECTS[0];

  return (
    <div className="overflow-x-clip">
      {/* 1. Soft Tinted Split Intro */}
      <section className="bg-gradient-to-b from-[#ECFDF5] via-[#F0FDFA] to-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[360px] overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
              <img
                src={STUDIO_INFO.profileImage}
                alt="Stephen Obayuwana, web designer and developer"
                referrerPolicy="no-referrer"
                className="aspect-[4/4.3] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(2.5rem,4.6vw,4rem)] font-bold italic leading-[1.05] tracking-tight text-[#0F766E]">
              Hi! I’m Stephen.
            </h1>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                I’m a website designer and developer who skips the jargon. I
                build clean, credible websites made for businesses that want to
                look professional and win more clients.
              </p>
              <p>
                My focus is simple: strong design, fast mobile performance,
                Google visibility, and clear pathways that turn visitors into
                paying enquiries.
              </p>
              <p>
                From domain and business emails to payments and 1-year support,
                I handle the setup so you can stay focused on running your
                business.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate({ page: "portfolio" })}
              className="group mt-7 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#0F766E]"
            >
              <span>See What I’ve Created</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0F766E] text-white transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Bold Teal Band: Let's Work Together / Not the Best Fit */}
      <section className="bg-gradient-to-br from-[#0F766E] to-[#115E59] py-16 sm:py-20">
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-7 px-5 sm:px-8 md:grid-cols-2">
          <div className="card-shadow flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold italic text-[#0F766E]">
                Let’s work together if...
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-slate-700">
                {GREAT_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: "start-project" })}
              className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#0F766E] px-6 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#115E59]"
            >
              Let’s Do This!
            </button>
          </div>

          <div className="card-shadow flex flex-col justify-between rounded-2xl bg-white p-7 sm:p-8">
            <div>
              <h2 className="font-display text-2xl font-bold italic text-slate-900">
                We’re not the best fit if...
              </h2>
              <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-slate-700">
                {NOT_BEST_FIT.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ page: "services" })}
              className="mt-8 inline-flex min-h-[46px] w-full items-center justify-center rounded-full border-2 border-slate-200 bg-white px-6 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors hover:border-slate-300"
            >
              Explore Services First
            </button>
          </div>
        </div>
      </section>

      {/* 3. Featured Client Quote Row */}
      {/* <Reveal>
        <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: "project", slug: featured.slug })
                }
                className="group block w-full text-left"
              >
                <ProjectVisual project={featured} aspectClass="aspect-[4/3]" />
              </button>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {featured.title} · {featured.industry}
              </p>
              <blockquote className="mt-3 font-display text-2xl leading-snug text-slate-900 sm:text-3xl">
                “{featured.testimonial.quote}”
              </blockquote>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: "project", slug: featured.slug })
                }
                className="mt-6 inline-flex min-h-[42px] items-center rounded-full border border-slate-300 bg-white px-5 text-xs font-bold uppercase tracking-wider text-slate-800 transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
              >
                See The Work
              </button>
            </div>
          </div>
        </section>
      </Reveal> */}

      {/* 4. Full-Width Workspace Photo */}
      {/* <section className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
          <img
            src={STUDIO_INFO.deskImage}
            alt="Stephen working at his desk"
            referrerPolicy="no-referrer"
            className="h-[300px] w-full object-cover object-center sm:h-[420px]"
          />
        </div>
      </section> */}

      {/* 5. My Promise to You */}
      <Reveal>
        <PromiseGrid />
      </Reveal>
    </div>
  );
}
