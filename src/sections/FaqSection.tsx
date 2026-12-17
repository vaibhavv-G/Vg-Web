import React, {useState} from 'react';
import {ChevronDown} from 'lucide-react';
import {FAQS} from '../data/agencyData';
import {Reveal} from '../components/Reveal';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="border-t-4 border-[#1b1c15] bg-[#f5f4e8] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1b1c15] pb-5">
            <div>
              <p className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
                Got Questions? · Everything You Need To Know
              </p>
              <h2 className="font-display-anton text-balance mt-1 text-3xl text-[#1b1c15] uppercase sm:text-4xl">
                Frequently Asked.
              </h2>
            </div>
            <span className="border-2 border-[#1b1c15] bg-[#ccff00] px-3 py-1 font-mono-label text-[11px] font-bold text-[#1b1c15] uppercase shadow-[3px_3px_0_0_#1b1c15]">
              {FAQS.length} Answers
            </span>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;

            return (
              <div
                key={faq.id}
                className="border-2 border-[#1b1c15] bg-[#ffffff] shadow-[4px_4px_0_0_#1b1c15]"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left transition-colors hover:bg-[#efeee3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047ff]"
                  >
                    <span className="font-mono-label text-xs font-bold tracking-wide text-[#1b1c15] uppercase sm:text-sm">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0047ff] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="accordion-content"
                >
                  <div className="accordion-inner">
                    <p className="border-t-2 border-[#1b1c15]/15 px-4 py-3.5 text-sm leading-relaxed text-[#444933]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
