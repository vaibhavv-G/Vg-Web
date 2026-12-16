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
      className="border-t border-white/10 bg-[#090909] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-sm font-semibold text-[#C69BFF]">FAQ</p>
            <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base text-[#E9D5FF]/80">
              Clear answers about pricing, separate domain and hosting charges, timelines, and
              support.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;

            return (
              <div key={faq.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleFaq(faq.id)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#C69BFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69BFF]"
                  >
                    <span className="text-base font-semibold text-white sm:text-lg">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#C69BFF] transition-transform duration-200 ${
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
                    <p className="pb-5 text-sm leading-relaxed text-[#E9D5FF]/80 sm:text-base">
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
