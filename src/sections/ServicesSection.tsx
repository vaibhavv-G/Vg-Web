import React from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  LayoutTemplate,
  MessageCircle,
  RefreshCw,
  Search,
  Smartphone,
  UtensilsCrossed,
} from 'lucide-react';
import {SERVICES, ServiceItem, buildWhatsAppUrl} from '../data/agencyData';
import {Reveal} from '../components/Reveal';

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  const props = {className: 'h-5 w-5', 'aria-hidden': true as const};
  switch (iconName) {
    case 'building':
      return <Building2 {...props} />;
    case 'layout':
      return <LayoutTemplate {...props} />;
    case 'utensils':
      return <UtensilsCrossed {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'refresh':
      return <RefreshCw {...props} />;
    case 'smartphone':
      return <Smartphone {...props} />;
    case 'message':
      return <MessageCircle {...props} />;
    case 'search':
      return <Search {...props} />;
  }
}

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#090909] via-[#1B0936] to-[#090909] py-20 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[700px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#8B2FE8]/25 via-[#C69BFF]/15 to-[#315BFF]/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-[#C69BFF]">Services</p>
            <h2 className="text-balance mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Tailored Digital Solutions for Growing Indian Businesses
            </h2>
            <p className="mt-4 text-base text-[#E9D5FF]/80">
              Every service is built around clarity, mobile responsiveness, and turning website
              visitors into real enquiries.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => {
            const waLink = buildWhatsAppUrl(
              `Hello VG WebStudio! I would like to enquire about your "${service.title}" service.`
            );

            return (
              <Reveal key={service.id} delayMs={idx * 55}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-[#8B2FE8]/35 bg-[#120822]/90 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#C69BFF] hover:shadow-[0_0_28px_rgba(139,47,232,0.35)]">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-[#8B2FE8]/45 to-[#315BFF]/35 text-[#E9D5FF]">
                      {renderServiceIcon(service.iconName)}
                    </div>
                    <h3 className="mt-5 text-lg font-bold text-white">{service.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#E9D5FF]/75">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C69BFF] transition-colors hover:text-white"
                    >
                      <span>Enquire on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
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
