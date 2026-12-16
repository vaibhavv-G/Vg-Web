import React from 'react';
import {ABOUT_PILLARS} from '../data/agencyData';
import {Reveal} from '../components/Reveal';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="border-t border-white/10 bg-[#090909] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#C69BFF]">About VG WebStudio</p>
            <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Your Business. Our Digital Growth.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#E9D5FF]/80">
              VG WebStudio is an Indian website design and development agency dedicated to giving
              local businesses, hospitality brands, coaching institutes, and startups a modern,
              credible presence online.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#E9D5FF]/75">
              We focus on clean design, smartphone speed, and direct WhatsApp customer enquiries—so
              your website works as a genuine business asset.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="divide-y divide-white/10 rounded-2xl border border-[#8B2FE8]/35 bg-[#120822]/90 px-6 sm:px-8">
              {ABOUT_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.number} delayMs={idx * 80}>
                  <div className="flex items-start gap-5 py-6">
                    <span className="font-[family-name:var(--font-mono)] text-sm font-bold text-[#C69BFF] tabular-nums">
                      {pillar.number}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-white">{pillar.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#E9D5FF]/75">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
