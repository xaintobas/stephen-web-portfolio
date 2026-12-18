import { useState } from 'react';
import { ArrowUpRight, Globe, MessageCircle, ShieldCheck } from 'lucide-react';

export function ProjectVisual({ project, aspectClass = 'aspect-[4/3]' }) {
  const [imgError, setImgError] = useState(false);

  if (project.image && !imgError) {
    return (
      <div className={`relative w-full overflow-hidden bg-slate-100 ${aspectClass}`}>
        <img
          src={project.image}
          alt={project.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden bg-[#0F172A] p-6 text-white ${aspectClass}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Globe className="h-3.5 w-3.5 text-teal-400" />
          <span>{project.liveDomain}</span>
        </div>
        <span className="text-xs font-mono text-teal-400">{project.timeline}</span>
      </div>

      <div className="my-auto grid grid-cols-12 gap-4 py-4">
        <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <div>
            <p className="text-[11px] font-medium text-teal-400">{project.industry}</p>
            <h4 className="mt-1.5 font-display text-lg font-semibold leading-snug text-white">
              {project.title}
            </h4>
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
              {project.sampleOrderItems[0]?.name} · {project.sampleOrderItems[0]?.price}
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-teal-400">
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp Order Ready</span>
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-slate-900 p-3.5">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Mobile View</span>
            <ArrowUpRight className="h-3 w-3" />
          </div>
          <div className="space-y-2 py-2">
            {project.sampleOrderItems.slice(0, 2).map((item) => (
              <div key={item.name} className="rounded border border-white/10 bg-black/40 p-2">
                <p className="truncate text-[11px] font-medium text-slate-100">{item.name}</p>
                <p className="font-mono text-[10px] text-teal-400 tabular-nums">{item.price}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <ShieldCheck className="h-3 w-3 text-teal-400" />
            <span>GMB + SSL Verified</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
        <span>{project.sourceChannel}</span>
        <span className="font-mono text-slate-200 tabular-nums">{project.outcomeMetric}</span>
      </div>
    </div>
  );
}
