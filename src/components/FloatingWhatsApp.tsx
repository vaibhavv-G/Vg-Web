import React from 'react';
import {buildWhatsAppUrl} from '../data/agencyData';
import {WhatsAppIcon} from './WhatsAppIcon';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(
    'Hello VG WebStudio! I would like to discuss building a website for my business.'
  );

  return (
    <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5">
      <span className="pointer-events-none hidden border-2 border-[#1b1c15] bg-[#ffffff] px-3 py-1.5 font-mono-label text-[11px] font-bold tracking-wider text-[#1b1c15] uppercase shadow-[3px_3px_0_0_#1b1c15] sm:inline-block">
        WhatsApp Us
      </span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VG WebStudio on WhatsApp"
        className="neo-btn flex h-14 w-14 items-center justify-center border-[3px] border-[#1b1c15] bg-[#25D366] shadow-[4px_4px_0_0_#1b1c15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047ff]"
      >
        <WhatsAppIcon className="h-9 w-9" />
      </a>
    </div>
  );
};
