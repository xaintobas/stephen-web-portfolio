import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectVisual } from "../components/ProjectVisual.jsx";
import { PROJECTS } from "../data/studioData.js";

const CATEGORIES = ["All Projects", "Service Websites", "E-commerce & Orders"];

export function PortfolioPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects =
    activeFilter === "All Projects"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="overflow-x-clip">
      {/* 1. Bold Teal Hero Banner */}
      <section className="bg-gradient-to-br from-[#0F766E] via-[#0D9488] to-[#115E59] py-16 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="font-display text-[clamp(2.8rem,6vw,4.75rem)] font-bold leading-none tracking-tight text-white">
            <span className="italic">Past</span>{" "}
            <span className="font-normal">Projects</span>
          </h1>
          <p className="mt-4 text-base text-teal-50/95 sm:text-lg">
            Real websites built for brands ready to look professional and rank
            on Google.
          </p>
          <div className="mt-7 flex justify-center">
            <ArrowDown className="h-6 w-6 text-teal-100" />
          </div>
        </div>
      </section>

      {/* 2. Simple Filter Tabs + Crisp 3-Column Card Grid */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="mb-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-slate-200/70 p-1"
          >
            {CATEGORIES.map((category) => {
              const selected = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[38px] whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    selected
                      ? "bg-white text-slate-950 shadow-sm"
                      : "text-slate-600 hover:text-slate-950"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col items-center text-center"
            >
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: "project", slug: project.slug })
                }
                className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg"
              >
                <ProjectVisual project={project} aspectClass="aspect-square" />
              </button>

              <h2 className="mt-5 font-display text-2xl font-bold italic text-slate-950">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ page: "project", slug: project.slug })
                  }
                  className="transition-colors hover:text-[#0F766E]"
                >
                  {project.title}
                </button>
              </h2>

              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: "project", slug: project.slug })
                }
                className={`mt-3 w-full rounded-md px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-900 transition-opacity hover:opacity-85 ${project.ribbonBg}`}
              >
                {project.ribbonLabel}
              </button>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-slate-600 transition-colors hover:text-[#0F766E]"
                >
                  <span>Visit live site</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 3. Centered Closing CTA */}
      <section className="mx-auto max-w-2xl px-5 py-14 text-center sm:px-8 sm:py-20">
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-bold italic leading-[1.08] text-slate-950">
          Ready to <span className="text-[#0F766E]">Build</span> Your Website?
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
          Share a few quick details and I’ll reply within 24 hours with a clear
          plan.
        </p>
        <button
          type="button"
          onClick={() => onNavigate({ page: "start-project" })}
          className="group mt-7 inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#0F766E] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
        >
          <span>Start a Project</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#0F766E] transition-transform group-hover:translate-x-0.5">
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </section>
    </div>
  );
}
