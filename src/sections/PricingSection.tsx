import React from 'react';
import {ArrowRight, Check, Info, MessageCircle} from 'lucide-react';
import {ADDITIONAL_CHARGES, PRICING_PLANS, buildWhatsAppUrl} from '../data/agencyData';
import {Reveal} from '../components/Reveal';
import {AnimatedCounter} from '../components/AnimatedCounter';

interface PricingSectionProps {
  onSelectPackageForContact: (packageLabel: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPackageForContact,
}) => {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#090909] via-[#210A42] to-[#090909] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-[#8B2FE8]/35 via-[#C69BFF]/15 to-[#315BFF]/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-[#C69BFF]">
              Pricing &amp; All Charges
            </p>
            <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Transparent Packages &amp; Separate Charge Breakdown
            </h2>
            <p className="mt-4 text-base text-[#E9D5FF]/85">
              Choose the package that matches your business goals, with clear visibility into all
              included deliverables and separate charges.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            return (
              <Reveal key={plan.id} delayMs={idx * 85} className="flex">
                <div
                  className={`flex w-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1.5 sm:p-7 ${
                    isPopular
                      ? 'border-2 border-[#E9D5FF] bg-gradient-to-b from-[#3B1373] via-[#260C4D] to-[#130824] shadow-[0_0_45px_rgba(139,47,232,0.5)]'
                      : 'border border-[#8B2FE8]/45 bg-[#120822]/90 shadow-[0_0_24px_rgba(50,16,95,0.4)] hover:border-[#C69BFF] hover:shadow-[0_0_32px_rgba(139,47,232,0.35)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold tracking-wider text-white">
                        {plan.name}
                      </h3>
                      {isPopular && (
                        <span className="text-xs font-bold text-[#C69BFF]">
                          Most Popular
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="text-4xl font-extrabold tracking-tight text-white">
                        <AnimatedCounter target={plan.numericPrice} prefix="₹" />
                      </span>
                      <span className="text-xs font-medium text-[#E9D5FF]/70">
                        starting
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#E9D5FF]/80">
                      {plan.subtitle}
                    </p>

                    <div className="my-6 h-px w-full bg-white/15" />

                    <ul className="space-y-3" aria-label={`${plan.name} features`}>
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-white/95"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isPopular ? 'text-[#E9D5FF]' : 'text-[#C69BFF]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 space-y-2.5 pt-2">
                    <a
                      href={buildWhatsAppUrl(plan.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] whitespace-nowrap ${
                        isPopular
                          ? 'bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] text-white shadow-[0_0_24px_rgba(198,155,255,0.45)] hover:shadow-[0_0_32px_rgba(233,213,255,0.65)]'
                          : 'border border-[#C69BFF]/45 bg-[#1E0B3B] text-white hover:border-white hover:bg-gradient-to-r hover:from-[#8B2FE8] hover:to-[#315BFF]'
                      }`}
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                      <span>Choose {plan.name}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectPackageForContact(plan.packageOptionLabel)}
                      className="flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#E9D5FF] transition-colors hover:border-white/40 hover:text-white"
                    >
                      <span>Enquire via Form</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delayMs={160}>
          <div className="mt-12 rounded-2xl border border-[#8B2FE8]/40 bg-[#120822]/90 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#C69BFF] uppercase">
                  Complete Charge Transparency
                </p>
                <h3 className="mt-1 text-xl font-bold text-white">
                  Separate &amp; Additional Charges
                </h3>
              </div>
              <p className="text-xs text-[#E9D5FF]/75">
                Explained upfront before starting work
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {ADDITIONAL_CHARGES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/10 bg-[#0D061A] p-4"
                >
                  <p className="text-xs font-semibold text-[#C69BFF]">{item.chargeStatus}</p>
                  <h4 className="mt-1 text-sm font-bold text-white">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#E9D5FF]/75">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-white/10 bg-[#190B33]/70 px-4 py-3 text-xs leading-relaxed text-[#E9D5FF]/85 sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C69BFF]" aria-hidden="true" />
              <p>
                Prices listed above are starting prices. Final pricing depends on website
                requirements and project scope. Domain registration, paid hosting, and third-party
                services are charged separately.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
