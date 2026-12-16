import React from 'react';
import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/agencyData';

export const FloatingWhatsApp: React.FC = () => {
  const url = buildWhatsAppUrl(
    'Hello VG WebStudio! I would like to discuss building a website for my business.'
  );

  return (
    <div className="fixed right-5 bottom-5 z-40 flex items-center gap-2.5">
      <span className="pointer-events-none hidden rounded-full border border-white/20 bg-[#140928]/95 px-3 py-1.5 text-xs font-semibold text-[#E9D5FF] shadow-lg backdrop-blur-sm sm:inline-block">
        Chat with VG WebStudio
      </span>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VG WebStudio on WhatsApp"
        className="animate-whatsapp-glow flex h-13 w-13 items-center justify-center rounded-full border border-white/30 bg-gradient-to-br from-[#8B2FE8] to-[#315BFF] text-white transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <MessageCircle className="h-6 w-6 text-[#25D366]" aria-hidden="true" />
      </a>
    </div>
  );
};
