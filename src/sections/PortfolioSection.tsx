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
      className="bg-grid-pattern border-t-4 border-[#1b1c15] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <p className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
                Our Work · Demo Website Layouts
              </p>
              <h2 className="font-display-anton text-balance mt-1.5 text-3xl text-[#1b1c15] uppercase sm:text-4xl">
                Sample Websites Across Key Industries.
              </h2>
              <p className="mt-3 text-base text-[#444933]">
                Explore sample browser previews designed by VG WebStudio. Every preview below is
                clearly labeled as a demo project to showcase layout quality and responsiveness.
              </p>
            </div>
            <span className="border-2 border-[#1b1c15] bg-[#ffffff] px-3 py-1 font-mono-label text-[11px] font-bold text-[#1b1c15] uppercase shadow-[3px_3px_0_0_#1b1c15]">
              {visibleDemos.length} Demo Previews
            </span>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Filter demo websites by business category"
          className="mt-8 flex flex-wrap gap-2.5"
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
                className={`min-h-[38px] border-2 border-[#1b1c15] px-4 py-1.5 font-mono-label text-xs font-bold uppercase transition-all duration-150 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#ccff00] text-[#1b1c15] shadow-[3px_3px_0_0_#1b1c15]'
                    : 'bg-[#ffffff] text-[#444933] hover:bg-[#f5f4e8] hover:text-[#1b1c15]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleDemos.map((demo, idx) => (
            <Reveal key={demo.id} delayMs={idx * 55}>
              <article className="group flex h-full flex-col overflow-hidden border-4 border-[#1b1c15] bg-[#ffffff] shadow-[6px_6px_0_0_#1b1c15]">
                <div className="flex items-center justify-between gap-2 border-b-2 border-[#1b1c15] bg-[#efeee3] px-3.5 py-2">
                  <div className="flex min-w-0 items-center gap-1.5 font-mono-label text-[11px] font-bold text-[#1b1c15]">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-[#0047ff]" aria-hidden="true" />
                    <span className="truncate">{demo.domain}</span>
                  </div>
                  <span className="font-mono-label text-[10px] font-bold tracking-wider text-[#d43f00] uppercase shrink-0">
                    DEMO PROJECT
                  </span>
                </div>

                <div className="relative aspect-[16/9] w-full overflow-hidden border-b-2 border-[#1b1c15] bg-[#e4e3d7]">
                  <img
                    src={demo.image}
                    alt={demo.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono-label text-[11px] font-bold tracking-wider text-[#0047ff] uppercase">
                      {demo.category}
                    </p>
                    <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#1b1c15] uppercase">
                      {demo.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#444933]">
                      {demo.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t-2 border-[#1b1c15]/15 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedDemo(demo)}
                      className="neo-btn inline-flex min-h-[40px] w-full items-center justify-center gap-2 border-2 border-[#1b1c15] bg-[#ccff00] px-4 py-2 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[3px_3px_0_0_#1b1c15]"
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
