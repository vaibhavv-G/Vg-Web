import React from 'react';

interface LogoProps {
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({showTagline = false}) => {
  return (
    <div className="inline-flex items-center gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-gradient-to-br from-[#8B2FE8] to-[#315BFF] shadow-[0_0_16px_rgba(139,47,232,0.55)]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M4.5 6.5L9.5 17.5L13 9.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 8.5C18.5 7 16.9 6.2 15 6.2C12 6.2 10 8.5 10 12C10 15.5 12 17.8 15 17.8C17.8 17.8 19.6 15.8 19.6 12.8H15.2"
            stroke="#E9D5FF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-[family-name:var(--font-display)] text-base font-extrabold tracking-tight text-white">
          VG <span className="text-[#C69BFF]">WebStudio</span>
        </span>
        {showTagline && (
          <span className="mt-1 text-[11px] font-medium text-white/70">
            Your Business. Our Digital Growth.
          </span>
        )}
      </div>
    </div>
  );
};
