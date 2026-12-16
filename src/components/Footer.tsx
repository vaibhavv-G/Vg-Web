import React from 'react';
import {Mail, MessageCircle, Phone} from 'lucide-react';
import {AGENCY_CONTACT, buildWhatsAppUrl} from '../data/agencyData';
import {Logo} from './Logo';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Our Work', href: '#portfolio'},
  {label: 'Pricing', href: '#pricing'},
  {label: 'FAQ', href: '#faq'},
  {label: 'Contact Us', href: '#contact'},
];

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hello VG WebStudio! I am interested in getting a website for my business. Please share details.'
  );

  return (
    <footer className="border-t border-[#8B2FE8]/30 bg-[#090909] text-white/75">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <a
              href="#home"
              aria-label="VG WebStudio Home"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-[#C69BFF]"
            >
              <Logo showTagline />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              Modern, engaging, and affordable websites built to help Indian businesses grow
              online.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-white">Sections</h2>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 transition-colors hover:text-[#C69BFF]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/75 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span className="tabular-nums">WhatsApp: {AGENCY_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONTACT.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white/75 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C69BFF]" aria-hidden="true" />
                  <span className="tabular-nums">{AGENCY_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={AGENCY_CONTACT.emailHref}
                  className="inline-flex items-center gap-2.5 break-all text-white/75 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#315BFF]" aria-hidden="true" />
                  <span>{AGENCY_CONTACT.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/60">
          <p>© 2026 VG WebStudio. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
