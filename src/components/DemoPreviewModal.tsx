import React, {useEffect, useState} from 'react';
import {Check, Globe, Monitor, Smartphone, X} from 'lucide-react';
import {PortfolioDemo, buildWhatsAppUrl} from '../data/agencyData';
import {WhatsAppIcon} from './WhatsAppIcon';

interface DemoPreviewModalProps {
  demo: PortfolioDemo | null;
  onClose: () => void;
}

export const DemoPreviewModal: React.FC<DemoPreviewModalProps> = ({demo, onClose}) => {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  useEffect(() => {
    if (!demo) return;
    setViewportMode('desktop');
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [demo, onClose]);

  if (!demo) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello VG WebStudio! I liked your "${demo.title}" (${demo.category}) demo website layout and want a similar website for my business.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b1c15]/80 p-4 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border-4 border-[#1b1c15] bg-[#fbfaee] text-[#1b1c15] shadow-[10px_10px_0_0_#000000]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-4 border-[#1b1c15] bg-[#f5f4e8] px-5 py-3.5">
          <div className="min-w-0">
            <p className="font-mono-label text-[11px] font-bold tracking-wider text-[#0047ff] uppercase">
              DEMO PROJECT · {demo.category}
            </p>
            <h3 id="demo-modal-title" className="font-display-anton truncate text-xl tracking-wide text-[#1b1c15] uppercase">
              {demo.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex border-2 border-[#1b1c15] bg-[#ffffff] p-0.5">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono-label text-xs font-bold uppercase transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-[#ccff00] text-[#1b1c15]'
                    : 'text-[#444933] hover:text-[#1b1c15]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 font-mono-label text-xs font-bold uppercase transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-[#ccff00] text-[#1b1c15]'
                    : 'text-[#444933] hover:text-[#1b1c15]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="inline-flex h-9 w-9 items-center justify-center border-2 border-[#1b1c15] bg-[#ffffff] text-[#1b1c15] transition-colors hover:bg-[#ccff00]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <div
            className={`mx-auto overflow-hidden border-[3px] border-[#1b1c15] bg-[#ffffff] shadow-[6px_6px_0_0_#1b1c15] transition-all duration-300 ${
              viewportMode === 'mobile' ? 'max-w-[360px]' : 'w-full'
            }`}
          >
            <div className="flex items-center gap-2 border-b-2 border-[#1b1c15] bg-[#efeee3] px-3.5 py-2 font-mono-label text-xs text-[#1b1c15]">
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#0047ff]" aria-hidden="true" />
              <span className="truncate">https://{demo.domain}</span>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden border-b-2 border-[#1b1c15] bg-[#e4e3d7]">
              <img
                src={demo.image}
                alt={demo.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5">
              <p className="text-sm leading-relaxed text-[#444933]">{demo.summary}</p>
              <div className="mt-4 flex flex-wrap gap-3 text-xs font-bold text-[#1b1c15]">
                {demo.highlights.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#0047ff]" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#1b1c15]/20 pt-5">
            <p className="text-xs font-medium text-[#444933]">
              Want a custom version of this layout built for your business?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="neo-btn inline-flex min-h-[42px] items-center gap-2 border-2 border-[#1b1c15] bg-[#ccff00] px-5 py-2 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[4px_4px_0_0_#1b1c15]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Request Similar Website</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
