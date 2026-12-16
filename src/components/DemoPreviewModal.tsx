import React, {useEffect, useState} from 'react';
import {Check, Globe, MessageCircle, Monitor, Smartphone, X} from 'lucide-react';
import {PortfolioDemo, buildWhatsAppUrl} from '../data/agencyData';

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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#C69BFF]/45 bg-[#120822] text-white shadow-[0_24px_80px_rgba(50,16,95,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 bg-[#090909] px-5 py-3.5">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wider text-[#C69BFF] uppercase">
              DEMO PROJECT · {demo.category}
            </p>
            <h3 id="demo-modal-title" className="truncate text-base font-bold text-white">
              {demo.title}
            </h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-lg border border-white/15 bg-[#190B33] p-0.5">
              <button
                type="button"
                onClick={() => setViewportMode('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewportMode === 'desktop'
                    ? 'bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] text-white'
                    : 'text-[#E9D5FF]/75 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewportMode('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewportMode === 'mobile'
                    ? 'bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] text-white'
                    : 'text-[#E9D5FF]/75 hover:text-white'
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <div
            className={`mx-auto overflow-hidden rounded-xl border border-white/20 bg-[#090909] transition-all duration-300 ${
              viewportMode === 'mobile' ? 'max-w-[360px]' : 'w-full'
            }`}
          >
            <div className="flex items-center gap-2 border-b border-white/10 bg-[#170B2D] px-3.5 py-2 text-xs text-[#E9D5FF]/85">
              <Globe className="h-3.5 w-3.5 shrink-0 text-[#C69BFF]" aria-hidden="true" />
              <span className="truncate font-[family-name:var(--font-mono)]">
                https://{demo.domain}
              </span>
            </div>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#1D0B3B]">
              <img
                src={demo.image}
                alt={demo.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5">
              <p className="text-sm leading-relaxed text-[#E9D5FF]/85">{demo.summary}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {demo.highlights.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8B2FE8]/45 bg-[#1B0C35] px-3 py-1 text-xs font-medium text-[#E9D5FF]"
                  >
                    <Check className="h-3 w-3 text-[#C69BFF]" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <p className="text-xs text-[#E9D5FF]/70">
              Want a custom version of this design tailored for your brand?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_24px_rgba(139,47,232,0.5)]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
              <span>Request Similar Website</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
