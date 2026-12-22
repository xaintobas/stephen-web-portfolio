import { useState } from "react";
import { ArrowUpRight, Globe, MessageCircle, ShieldCheck } from "lucide-react";

export function ProjectVisual({ project, aspectClass = "aspect-[4/3]" }) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Clean fallback browser mockup for live sites without an attached screenshot (e.g. Shamrock Manor)
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#132638] to-[#0F766E] p-6 text-white ${aspectClass}`}
    >
      <div className="flex items-center justify-between border-b border-white/15 pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-teal-200">
          <Globe className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{project.liveDomain}</span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-white/80">
          <span>Live</span>
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </div>

      <div className="my-auto py-4 text-left">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
          {project.industry}
        </p>
        <h4 className="mt-2 font-display text-2xl font-bold italic leading-tight text-white">
          {project.title}
        </h4>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-200">
          {project.summary}
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-slate-200">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-teal-300" />
          <span>{project.outcomeMetric}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-teal-200">
          <MessageCircle className="h-3 w-3" />
          <span>{project.year}</span>
        </span>
      </div>
    </div>
  );
}
