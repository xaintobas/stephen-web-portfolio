import { Award, LifeBuoy, Search, ShieldCheck, Smile, Target } from 'lucide-react';
import { PROMISE_CARDS } from '../data/studioData.js';

const ICON_MAP = {
  target: Target,
  search: Search,
  award: Award,
  smile: Smile,
  shield: ShieldCheck,
  lifeBuoy: LifeBuoy,
};

export function PromiseGrid({ heading = 'My Promise to You...' }) {
  return (
    <section className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="mb-10">
        <span className="inline-block rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0F766E]">
          What You Can Expect
        </span>
        <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold italic leading-[1.1] tracking-tight text-slate-950">
          {heading}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {PROMISE_CARDS.map((card) => {
          const Icon = ICON_MAP[card.iconName] || Target;
          return (
            <div
              key={card.title}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-200/80 p-6 shadow-sm transition-all duration-300 ease-out hover:rotate-0 hover:-translate-y-1 hover:shadow-md sm:p-7 ${card.bg} ${card.rotate}`}
            >
              <div>
                <h3 className="font-display text-lg font-bold italic tracking-tight text-slate-950">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">{card.body}</p>
              </div>
              <div className="mt-6 flex justify-center">
                <Icon className="h-5 w-5 text-[#0F766E] transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
