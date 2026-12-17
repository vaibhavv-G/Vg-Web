import React from 'react';

interface LogoProps {
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({showTagline = false}) => {
  return (
    <div className="inline-flex items-center gap-2.5 shrink-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#1b1c15] bg-[#ccff00] shadow-[3px_3px_0_0_#1b1c15]">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#1b1c15]"
        >
          <path
            d="M4.5 6.5L9.5 17.5L13 9.5"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="M19.5 8.5C18.5 7 16.9 6.2 15 6.2C12 6.2 10 8.5 10 12C10 15.5 12 17.8 15 17.8C17.8 17.8 19.6 15.8 19.6 12.8H15.2"
            stroke="#0047ff"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display-anton text-xl tracking-wide text-[#1b1c15] uppercase whitespace-nowrap">
          VG <span className="text-[#0047ff]">WEBSTUDIO</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono-label text-[11px] font-bold text-[#444933] uppercase">
            Your Business. Our Digital Growth.
          </span>
        )}
      </div>
    </div>
  );
};
