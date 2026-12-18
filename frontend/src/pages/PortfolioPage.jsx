import { useState } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { ProjectVisual } from '@/src/components/ProjectVisual.jsx';
import { buildWhatsAppUrl, PROJECTS } from '@/src/data/studioData.js';

const CATEGORIES = [
  'All Projects',
  'Product Sellers',
  'Consultants & Services',
  'Food & Hospitality',
];

export function PortfolioPage({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState('All Projects');

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
      {/* Header + Interactive Category Filter */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#0F766E]">Portfolio</p>
          <h1 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-bold leading-[1.1] tracking-tight text-slate-950">
            Websites Built for Real Businesses &amp; Social Sellers
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Explore how each client moved from scattered social media enquiries to a dedicated
            website with WhatsApp ordering, payments, and Google search visibility. Click any
            project to inspect the full case study.
          </p>
        </div>

        {/* Functional Segmented Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1"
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
                className={`min-h-[36px] whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* All Projects Grid */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 ease-out hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
          >
            <button
              type="button"
              onClick={() => onNavigate({ page: 'project', slug: project.slug })}
              className="block w-full text-left focus-visible:outline-2 focus-visible:outline-teal-700"
            >
              <ProjectVisual project={project} aspectClass="aspect-[4/3]" />
            </button>

            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span>{project.industry}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                </div>

                <h2 className="mt-2 font-display text-xl font-bold text-slate-950">
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'project', slug: project.slug })}
                    className="text-left transition-colors hover:text-[#0F766E]"
                  >
                    {project.title}
                  </button>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.summary}</p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="font-mono text-xs font-medium text-[#0F766E] tabular-nums">
                  {project.outcomeMetric}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-slate-500">From {project.sourceChannel}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'project', slug: project.slug })}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-slate-950 transition-colors hover:text-[#0F766E]"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-950">
            Want Results Like These for Your Business?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Share your Instagram, Facebook, TikTok, or WhatsApp link and I’ll map out your website.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ page: 'start-project' })}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F766E] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115E59]"
          >
            <span>Start a Project</span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </button>
          <a
            href={buildWhatsAppUrl(
              'Hi Stephen, I checked your portfolio and want to ask about building a website like these.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-[#0F766E]" />
            <span>WhatsApp Enquiry</span>
          </a>
        </div>
      </section>
    </div>
  );
}
