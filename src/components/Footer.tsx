import React from 'react';
import {Mail, Phone} from 'lucide-react';
import {AGENCY_CONTACT, buildWhatsAppUrl} from '../data/agencyData';
import {Logo} from './Logo';
import {WhatsAppIcon} from './WhatsAppIcon';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Our Work', href: '#portfolio'},
  {label: 'Pricing', href: '#pricing'},
  {label: 'FAQ', href: '#faq'},
  {label: 'Contact', href: '#contact'},
];

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello VG WebStudio! I am interested in getting a website for my business. Please share details.'
  );

  return (
    <footer className="border-t-4 border-[#1b1c15] bg-[#f5f4e8] text-[#1b1c15]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="VG WebStudio Home"
              className="inline-block focus-visible:outline-2 focus-visible:outline-[#0047ff]"
            >
              <Logo showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#444933]">
              Modern, engaging, and affordable websites built to help Indian businesses stand out
              and convert visitors into direct WhatsApp, call, and email enquiries.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
              Sections
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#1b1c15] underline-offset-4 transition-colors hover:text-[#0047ff] hover:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono-label text-xs font-bold tracking-wider text-[#0047ff] uppercase">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm font-medium">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#1b1c15] transition-colors hover:text-[#0047ff]"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span className="tabular-nums">WhatsApp: {AGENCY_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 text-[#1b1c15] transition-colors hover:text-[#0047ff]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#d43f00]" aria-hidden="true" />
                  <span className="tabular-nums">{AGENCY_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 break-all text-[#1b1c15] transition-colors hover:text-[#0047ff]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#0047ff]" aria-hidden="true" />
                  <span>{AGENCY_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#1b1c15]/20 pt-6 font-mono-label text-xs text-[#444933]">
          <p>© 2026 VG WebStudio. All Rights Reserved.</p>
          <p>Made for Indian Businesses · English</p>
        </div>
      </div>
    </footer>
  );
};
