import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  MessageCircle,
} from "lucide-react";
import { ProjectVisual } from "../components/ProjectVisual.jsx";
import { buildWhatsAppUrl, PROJECTS } from "../data/studioData.js";

export function ProjectDetailPage({ slug, onNavigate }) {
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const resolvedIndex = projectIndex >= 0 ? projectIndex : 0;
  const project = PROJECTS[resolvedIndex];
  const prevProject =
    PROJECTS[(resolvedIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(resolvedIndex + 1) % PROJECTS.length];

  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0);
  const activeSample =
    project.sampleOrderItems[selectedSampleIndex] ??
    project.sampleOrderItems[0];

  const simulatedOrderMessage = `Hello ${project.clientName}, I saw "${activeSample.name}" (${activeSample.price}) on your website and would like to enquire.`;

  const startSimilarUrl = buildWhatsAppUrl(
    `Hi Stephen, I viewed "${project.title}" in your portfolio and want a similar high-converting website.`,
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <button
        type="button"
        onClick={() => onNavigate({ page: "portfolio" })}
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F766E]"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" />
        <span>Back to Portfolio</span>
      </button>

      {/* Header */}
      <div className="mt-5 grid grid-cols-1 gap-8 border-b border-slate-200 pb-9 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-700 tabular-nums">
              {project.year}
            </span>
          </div>
          <h1 className="mt-2 font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-bold italic leading-[1.06] tracking-tight text-slate-950">
            {project.title}
          </h1>
          <p className="mt-3 max-w-xl text-base text-slate-600 sm:text-lg">
            {project.summary}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0F766E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
            >
              <span>Visit Live Website</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          )}
        </div>

        <div className="card-shadow-sm rounded-2xl border-2 border-[#0F172A] bg-white p-5 lg:col-span-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Result
          </p>
          <p className="mt-1 font-display text-2xl font-bold italic text-[#0F766E]">
            {project.outcomeMetric}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">
            {project.outcomeContext}
          </p>
        </div>
      </div>

      {/* Main Browser Preview (scrollable when full-page screenshot is attached) */}
      <div className="mt-9 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="truncate px-4 font-mono text-xs text-slate-500">
            {project.liveDomain}
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="w-8" />
          )}
        </div>

        {project.image ? (
          <div className="max-h-[600px] w-full overflow-y-auto bg-slate-100">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="w-full object-cover object-top"
            />
          </div>
        ) : (
          <ProjectVisual project={project} aspectClass="aspect-[16/9]" />
        )}
      </div>

      {/* Content + Demo */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <section className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 sm:p-7">
            <div>
              <p className="font-mono text-xs font-medium uppercase text-slate-500">
                Challenge
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                {project.beforeState}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <p className="font-mono text-xs font-medium uppercase text-[#0F766E]">
                Solution
              </p>
              <ul className="mt-2 space-y-2">
                {project.solutionBuilt.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-slate-800"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="rounded-2xl bg-[#0F766E] p-7 text-white">
            <blockquote className="font-display text-xl font-semibold italic leading-snug text-white">
              “{project.testimonial.quote}”
            </blockquote>
            <p className="mt-4 text-sm text-teal-100">
              <span className="font-bold text-white">
                {project.testimonial.author}
              </span>
              {" · "}
              <span>{project.testimonial.role}</span>
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-3">
              <div>
                <dt className="text-xs text-slate-500">Domain</dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-slate-950">
                  {project.liveDomain}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Timeline</dt>
                <dd className="mt-1 font-mono text-xs font-semibold text-slate-950 tabular-nums">
                  {project.timeline}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500">Traffic Focus</dt>
                <dd className="mt-1 text-xs font-semibold text-slate-950">
                  {project.sourceChannel}
                </dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
              {project.deliverables.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Interactive Enquiry Demo */}
        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Live Flow Demo
            </p>
            <h3 className="mt-1 font-display text-lg font-bold italic text-slate-950">
              Tap an Item to Preview Quick Enquiry
            </h3>

            <div className="mt-4 space-y-2">
              {project.sampleOrderItems.map((item, idx) => {
                const active = idx === selectedSampleIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedSampleIndex(idx)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? "border-[#0F766E] bg-teal-50/70 text-slate-950"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-sm font-semibold">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {item.note}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-950 tabular-nums">
                      {item.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[11px] font-medium text-slate-500">
                Instant enquiry preview
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-800">
                “{simulatedOrderMessage}”
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    page: "start-project",
                    presetType: project.category,
                  })
                }
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0F766E] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <span>Build a Similar Website</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <a
                href={startSimilarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Previous / Next */}
      <nav
        aria-label="More portfolio projects"
        className="mt-14 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={() =>
            onNavigate({ page: "project", slug: prevProject.slug })
          }
          className="flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-slate-300"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </span>
          <span className="mt-1 font-display text-xl font-bold italic text-slate-950">
            {prevProject.title}
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigate({ page: "project", slug: nextProject.slug })
          }
          className="flex flex-col items-end rounded-2xl border border-slate-200 bg-white p-5 text-right transition-all hover:-translate-y-0.5 hover:border-slate-300"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <span>Next</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1 font-display text-xl font-bold italic text-slate-950">
            {nextProject.title}
          </span>
        </button>
      </nav>
    </div>
  );
}
