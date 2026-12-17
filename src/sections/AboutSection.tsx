import React from 'react';
import {ABOUT_PILLARS, AboutPillar} from '../data/agencyData';
import {Reveal} from '../components/Reveal';

function getPillarClasses(tone: AboutPillar['tone']): string {
  switch (tone) {
    case 'lime':
      return 'bg-[#ccff00] text-[#1b1c15]';
    case 'cobalt':
      return 'bg-[#0047ff] text-white';
    case 'cream':
      return 'bg-[#f5f4e8] text-[#1b1c15]';
    default:
      return 'bg-[#ffffff] text-[#1b1c15]';
  }
}

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-t-4 border-[#1b1c15] bg-[#fbfaee] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1b1c15] pb-5">
            <div>
              <p className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
                About VG WebStudio · Your Business. Our Digital Growth.
              </p>
              <h2 className="font-display-anton text-balance mt-1 text-3xl text-[#1b1c15] uppercase sm:text-4xl">
                Built For Real Business Enquiries.
              </h2>
            </div>
            <span className="border-2 border-[#1b1c15] bg-[#ccff00] px-3 py-1 font-mono-label text-[11px] font-bold text-[#1b1c15] uppercase shadow-[3px_3px_0_0_#1b1c15]">
              4 Core Pillars
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const isCobalt = pillar.tone === 'cobalt';
            return (
              <Reveal key={pillar.number} delayMs={idx * 75} className="flex">
                <div
                  className={`flex w-full flex-col justify-between border-4 border-[#1b1c15] p-5 neo-shadow-lg transition-transform duration-200 ${getPillarClasses(
                    pillar.tone
                  )} ${pillar.tiltClass}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display-anton text-5xl leading-none tabular-nums">
                        {pillar.number}
                      </span>
                      <span
                        className={`font-mono-label text-[10px] font-bold tracking-wider uppercase ${
                          isCobalt ? 'text-[#ccff00]' : 'text-[#444933]'
                        }`}
                      >
                        {pillar.label}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold tracking-tight uppercase">
                      {pillar.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isCobalt ? 'text-white/90' : 'text-[#444933]'
                      }`}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
