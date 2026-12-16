import React, {useState} from 'react';
import {Eye, Globe} from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_DEMOS,
  PortfolioCategory,
  PortfolioDemo,
} from '../data/agencyData';
import {Reveal} from '../components/Reveal';
import {DemoPreviewModal} from '../components/DemoPreviewModal';

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');
  const [selectedDemo, setSelectedDemo] = useState<PortfolioDemo | null>(null);

  const visibleDemos =
    activeCategory === 'All'
      ? PORTFOLIO_DEMOS
      : PORTFOLIO_DEMOS.filter((demo) => demo.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-white/10 bg-[#090909] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[420px] w-[580px] rounded-full bg-gradient-to-bl from-[#8B2FE8]/25 via-[#315BFF]/15 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#C69BFF]">Our Work</p>
            <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Demo Website Previews Across Key Industries
            </h2>
            <p className="mt-4 text-base text-[#E9D5FF]/80">
              Explore sample browser layouts designed by VG WebStudio. Every preview below is
              strictly labeled as a demo concept to demonstrate design structure and craft.
            </p>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter demo websites by business category"
          className="mt-8 flex flex-wrap gap-2"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-h-[38px] rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] text-white shadow-[0_0_20px_rgba(139,47,232,0.45)]'
                    : 'border border-white/15 bg-[#120822] text-[#E9D5FF]/80 hover:border-[#C69BFF]/50 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleDemos.map((demo, idx) => (
            <Reveal key={demo.id} delayMs={idx * 65}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#8B2FE8]/35 bg-[#120822]/90 transition-all duration-200 hover:-translate-y-1 hover:border-[#C69BFF] hover:shadow-[0_0_32px_rgba(139,47,232,0.35)]">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0D061A] px-4 py-2.5">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                    <span className="h-2 w-2 rounded-full bg-white/30" />
                  </div>
                  <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-[#E9D5FF]/75">
                    <Globe className="h-3 w-3 shrink-0 text-[#C69BFF]" aria-hidden="true" />
                    <span className="truncate font-[family-name:var(--font-mono)]">
                      {demo.domain}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold tracking-wider text-[#C69BFF] uppercase shrink-0">
                    DEMO PROJECT
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#1D0B3B]">
                  <img
                    src={demo.image}
                    alt={demo.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-semibold text-[#C69BFF]">{demo.category}</p>
                    <h3 className="mt-1 text-lg font-bold text-white">{demo.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#E9D5FF]/75">
                      {demo.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedDemo(demo)}
                      className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border border-[#C69BFF]/45 bg-[#1B0C35] px-4 py-2 text-xs font-semibold text-white transition-all hover:border-white hover:bg-gradient-to-r hover:from-[#8B2FE8] hover:to-[#315BFF]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview Demo Layout</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <DemoPreviewModal demo={selectedDemo} onClose={() => setSelectedDemo(null)} />
    </section>
  );
};
