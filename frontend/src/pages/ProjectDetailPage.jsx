import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import { ProjectVisual } from '@/src/components/ProjectVisual.jsx';
import { buildWhatsAppUrl, PROJECTS } from '@/src/data/studioData.js';

export function ProjectDetailPage({ slug, onNavigate }) {
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const resolvedIndex = projectIndex >= 0 ? projectIndex : 0;
  const project = PROJECTS[resolvedIndex];
  const prevProject = PROJECTS[(resolvedIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(resolvedIndex + 1) % PROJECTS.length];

  const [selectedSampleIndex, setSelectedSampleIndex] = useState(0);
  const activeSample = project.sampleOrderItems[selectedSampleIndex] ?? project.sampleOrderItems[0];

  const simulatedOrderMessage = `Hello ${project.clientName}, I saw "${activeSample.name}" (${activeSample.price}) on your website and would like to place an order / enquire.`;

  const startSimilarUrl = buildWhatsAppUrl(
    `Hi Stephen, I viewed the "${project.title}" project in your portfolio and want a similar website for my business.`
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      {/* Back to Portfolio */}
      <button
        type="button"
        onClick={() => onNavigate({ page: 'portfolio' })}
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950"
      >
        <ArrowLeft className="h-4 w-4 shrink-0" />
        <span>Back to All Projects</span>
      </button>

      {/* Project Header */}
      <div className="mt-6 grid grid-cols-1 gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{project.industry}</span>
            <span aria-hidden="true">·</span>
            <span>Originally {project.sourceChannel}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono text-slate-700 tabular-nums">{project.year}</span>
          </div>
          <h1 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold leading-[1.08] tracking-tight text-slate-950">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {project.summary}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-4">
          <p className="text-xs font-medium text-slate-500">Verified Outcome</p>
          <p className="mt-1 font-mono text-xl font-semibold text-[#0F766E] tabular-nums">
            {project.outcomeMetric}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">{project.outcomeContext}</p>
        </div>
      </div>

      {/* Main Visual Showcase */}
      <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <ProjectVisual project={project} aspectClass="aspect-[16/9]" />
      </div>

      {/* Case Study Narrative: Before & Solution */}
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <section className="rounded-2xl border border-slate-200 bg-white p-7">
            <p className="font-mono text-xs font-medium text-slate-500">01. The Starting Point</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">
              Before the Website
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">{project.beforeState}</p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-7">
            <p className="font-mono text-xs font-medium text-[#0F766E]">02. What Stephen Built</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-slate-950">
              Website &amp; Conversion Setup
            </h2>
            <ul className="mt-4 space-y-3">
              {project.solutionBuilt.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Attributable Testimonial */}
          <section className="rounded-2xl border border-slate-800 bg-[#0F172A] p-7 text-white">
            <p className="text-xs font-medium text-teal-300">Client Feedback</p>
            <blockquote className="mt-3 font-display text-xl font-medium leading-snug text-white">
              “{project.testimonial.quote}”
            </blockquote>
            <p className="mt-4 text-sm text-slate-300">
              <span className="font-semibold text-white">{project.testimonial.author}</span>
              {' · '}
              <span>{project.testimonial.role}</span>
            </p>
          </section>
        </div>

        {/* Interactive WhatsApp Order Flow Demo + Specs Sidebar */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-medium text-[#0F766E]">Interactive Feature Demo</p>
            <h3 className="mt-1 font-display text-lg font-bold text-slate-950">
              See How Their WhatsApp Ordering Works
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              Select a sample item from {project.title}’s website below to preview the exact
              pre-filled WhatsApp message customers send:
            </p>

            <div className="mt-4 space-y-2">
              {project.sampleOrderItems.map((item, idx) => {
                const active = idx === selectedSampleIndex;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setSelectedSampleIndex(idx)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      active
                        ? 'border-[#0F766E] bg-teal-50/70 text-slate-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0 pr-3">
                      <p className="truncate text-sm font-semibold">{item.name}</p>
                      <p className="truncate text-xs text-slate-500">{item.note}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-slate-950 tabular-nums">
                      {item.price}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <p className="text-[11px] font-medium text-slate-500">
                Pre-filled WhatsApp Message Preview
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-800">
                “{simulatedOrderMessage}”
              </p>
            </div>
          </div>

          {/* Deliverables Included */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h3 className="font-display text-lg font-bold text-slate-950">Project Summary</h3>
            <dl className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">Live Domain</dt>
                <dd className="font-mono text-xs font-medium text-slate-950">{project.liveDomain}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">Launch Timeline</dt>
                <dd className="font-mono text-xs font-medium text-slate-950 tabular-nums">
                  {project.timeline}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-slate-500">Original Channel</dt>
                <dd className="text-xs font-medium text-slate-950">{project.sourceChannel}</dd>
              </div>
            </dl>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-medium text-slate-500">Delivered Elements</p>
              <ul className="mt-2.5 space-y-2 text-sm text-slate-700">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'start-project', presetType: project.category })
                }
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
              >
                <span>Build a Similar Website</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
              <a
                href={startSimilarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
                <span>Ask Stephen About This Build</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="More portfolio projects"
        className="mt-16 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => onNavigate({ page: 'project', slug: prevProject.slug })}
          className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-5 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Previous Project</span>
          </span>
          <span className="mt-1.5 font-display text-lg font-bold text-slate-950">
            {prevProject.title}
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate({ page: 'project', slug: nextProject.slug })}
          className="flex flex-col items-end rounded-xl border border-slate-200 bg-white p-5 text-right transition-all duration-150 hover:-translate-y-0.5 hover:border-slate-300"
        >
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <span>Next Project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
          <span className="mt-1.5 font-display text-lg font-bold text-slate-950">
            {nextProject.title}
          </span>
        </button>
      </nav>
    </div>
  );
}
