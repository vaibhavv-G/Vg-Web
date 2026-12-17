import React from 'react';
import {ArrowRight, Check, Info} from 'lucide-react';
import {
  ADDITIONAL_CHARGES,
  COMPARISON_ROWS,
  PRICING_PLANS,
  PricingPlan,
  buildWhatsAppUrl,
} from '../data/agencyData';
import {Reveal} from '../components/Reveal';
import {AnimatedCounter} from '../components/AnimatedCounter';
import {WhatsAppIcon} from '../components/WhatsAppIcon';

interface PricingSectionProps {
  onSelectPackageForContact: (packageLabel: string) => void;
}

function getCardToneClasses(tone: PricingPlan['tone']): string {
  switch (tone) {
    case 'lime':
      return 'bg-[#ccff00] text-[#1b1c15] shadow-[8px_8px_0_0_#000000]';
    case 'cream':
      return 'bg-[#f5f4e8] text-[#1b1c15] shadow-[6px_6px_0_0_#1b1c15]';
    case 'cobalt':
      return 'bg-[#ffffff] text-[#1b1c15] shadow-[6px_6px_0_0_#0047ff]';
    default:
      return 'bg-[#ffffff] text-[#1b1c15] shadow-[6px_6px_0_0_#1b1c15]';
  }
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPackageForContact,
}) => {
  return (
    <section
      id="pricing"
      className="border-t-4 border-[#1b1c15] bg-[#fbfaee] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#1b1c15] pb-5">
            <div className="max-w-2xl">
              <p className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
                Pricing &amp; All Charges · Transparent Breakdown
              </p>
              <h2 className="font-display-anton text-balance mt-1.5 text-3xl text-[#1b1c15] uppercase sm:text-4xl">
                Pick Your Website Package &amp; See All Charges.
              </h2>
              <p className="mt-2.5 text-base text-[#444933]">
                Four clear starting packages plus a complete breakdown of separate charges before
                you commit.
              </p>
            </div>
            <span className="border-2 border-[#1b1c15] bg-[#d43f00] px-3 py-1 font-mono-label text-[11px] font-bold text-white uppercase shadow-[3px_3px_0_0_#1b1c15]">
              All Charges Shown Below
            </span>
          </div>
        </Reveal>

        {/* Four Neo-Brutalist Pricing Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4 xl:items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            const isCobalt = plan.tone === 'cobalt';
            return (
              <Reveal key={plan.id} delayMs={idx * 75} className="flex">
                <div
                  className={`flex w-full flex-col justify-between border-4 border-[#1b1c15] p-6 ${getCardToneClasses(
                    plan.tone
                  )}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b-2 border-[#1b1c15]/20 pb-3">
                      <h3 className="font-display-anton text-2xl tracking-wide text-[#1b1c15] uppercase">
                        {plan.name}
                      </h3>
                      <span
                        className={`border-2 border-[#1b1c15] px-2 py-0.5 font-mono-label text-[10px] font-bold uppercase ${
                          isPopular
                            ? 'bg-[#1b1c15] text-[#ccff00]'
                            : isCobalt
                            ? 'bg-[#0047ff] text-white'
                            : 'bg-[#ffffff] text-[#1b1c15]'
                        }`}
                      >
                        {isPopular ? 'MOST POPULAR' : plan.tag}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline gap-2">
                      <span className="font-display-anton text-5xl leading-none text-[#1b1c15]">
                        <AnimatedCounter target={plan.numericPrice} prefix="₹" />
                      </span>
                      <span className="font-mono-label text-[11px] font-bold text-[#444933] uppercase">
                        starting
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#444933]">
                      {plan.subtitle}
                    </p>

                    <div className="my-5 h-[2px] w-full bg-[#1b1c15]/20" />

                    <ul className="space-y-2.5" aria-label={`${plan.name} features`}>
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm font-medium text-[#1b1c15]"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 stroke-[2.75] ${
                              isCobalt ? 'text-[#0047ff]' : 'text-[#1b1c15]'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 space-y-2.5 pt-2">
                    <a
                      href={buildWhatsAppUrl(plan.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`neo-btn flex min-h-[44px] w-full items-center justify-center gap-2 border-2 border-[#1b1c15] px-4 py-2.5 font-mono-label text-xs font-bold uppercase shadow-[4px_4px_0_0_#1b1c15] whitespace-nowrap ${
                        isPopular
                          ? 'bg-[#1b1c15] text-[#ccff00]'
                          : isCobalt
                          ? 'bg-[#0047ff] text-white'
                          : 'bg-[#ccff00] text-[#1b1c15]'
                      }`}
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Choose {plan.name}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => onSelectPackageForContact(plan.packageOptionLabel)}
                      className="flex min-h-[38px] w-full items-center justify-center gap-1.5 border-2 border-[#1b1c15] bg-[#ffffff] px-4 py-2 font-mono-label text-[11px] font-bold text-[#1b1c15] uppercase transition-colors hover:bg-[#efeee3]"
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

        {/* Comparison Matrix Table matching iamnamang.in/store */}
        <Reveal delayMs={100}>
          <div className="mt-12 overflow-x-auto border-4 border-[#1b1c15] bg-[#ffffff] shadow-[6px_6px_0_0_#1b1c15]">
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b-4 border-[#1b1c15] bg-[#efeee3] font-mono-label text-[11px] font-bold text-[#1b1c15] uppercase">
                  <th className="p-3.5">Deliverable / Charge</th>
                  <th className="border-l-2 border-[#1b1c15]/25 p-3.5">Basic (₹999)</th>
                  <th className="border-l-2 border-[#1b1c15]/25 p-3.5">Starter (₹1,499)</th>
                  <th className="border-l-2 border-[#1b1c15]/25 bg-[#ccff00] p-3.5">
                    Professional (₹2,499)
                  </th>
                  <th className="border-l-2 border-[#1b1c15]/25 bg-[#0047ff] p-3.5 text-white">
                    Premium (₹3,499)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-[#1b1c15]/15">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-3.5 font-bold text-[#1b1c15]">{row.feature}</td>
                    <td className="border-l-2 border-[#1b1c15]/15 p-3.5 text-[#444933]">
                      {row.basic}
                    </td>
                    <td className="border-l-2 border-[#1b1c15]/15 p-3.5 text-[#444933]">
                      {row.starter}
                    </td>
                    <td className="border-l-2 border-[#1b1c15]/15 bg-[#ccff00]/20 p-3.5 font-semibold text-[#1b1c15]">
                      {row.professional}
                    </td>
                    <td className="border-l-2 border-[#1b1c15]/15 p-3.5 font-semibold text-[#1b1c15]">
                      {row.premium}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* All Separate & Additional Charges (mirrors iamnamang.in/store IMPORTANT NOTES block) */}
        <Reveal delayMs={140}>
          <div className="mt-10 border-4 border-[#1b1c15] bg-[#ccff00]/25 p-5 shadow-[6px_6px_0_0_#1b1c15] sm:p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#1b1c15] pb-3">
              <div>
                <p className="font-mono-label text-[10px] font-bold tracking-wider text-[#0047ff] uppercase">
                  Complete Charge Transparency
                </p>
                <h3 className="font-display-anton text-2xl text-[#1b1c15] uppercase">
                  Separate &amp; Additional Charges
                </h3>
              </div>
              <span className="border-2 border-[#1b1c15] bg-[#d43f00] px-2.5 py-0.5 font-mono-label text-[10px] font-bold text-white uppercase shadow-[2px_2px_0_0_#1b1c15]">
                No Hidden Costs
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ADDITIONAL_CHARGES.map((item) => (
                <div
                  key={item.title}
                  className="border-2 border-[#1b1c15] bg-[#ffffff] p-4"
                >
                  <p className="font-mono-label text-[10px] font-bold text-[#0047ff] uppercase">
                    {item.chargeStatus}
                  </p>
                  <h4 className="mt-1 text-sm font-extrabold text-[#1b1c15] uppercase">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#444933]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-3 border-2 border-[#1b1c15] bg-[#f5f4e8] px-4 py-3 text-xs leading-relaxed text-[#1b1c15] sm:text-sm">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#d43f00]" aria-hidden="true" />
              <p>
                <strong>Pricing Disclaimer:</strong> Prices listed above are starting prices.
                Final pricing depends on website requirements and project scope. Domain
                registration, paid hosting, and third-party services are charged separately.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
