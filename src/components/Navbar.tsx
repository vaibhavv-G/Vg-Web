import React, {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {SectionId} from '../data/agencyData';
import {Logo} from './Logo';

interface NavbarProps {
  activeSection: SectionId;
}

const NAV_ITEMS: {id: SectionId; label: string; href: string}[] = [
  {id: 'home', label: 'Home', href: '#home'},
  {id: 'about', label: 'About', href: '#about'},
  {id: 'services', label: 'Services', href: '#services'},
  {id: 'portfolio', label: 'Our Work', href: '#portfolio'},
  {id: 'pricing', label: 'Pricing', href: '#pricing'},
  {id: 'contact', label: 'Contact Us', href: '#contact'},
];

export const Navbar: React.FC<NavbarProps> = ({activeSection}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#090909]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="VG WebStudio Home"
          className="rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69BFF]"
        >
          <Logo />
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-gradient-to-r after:from-[#C69BFF] after:to-[#315BFF] after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69BFF] ${
                  isActive
                    ? 'text-white after:scale-x-100'
                    : 'text-white/75 hover:text-white after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-5 py-2 text-sm font-semibold text-white shadow-[0_0_20px_rgba(139,47,232,0.45)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(139,47,232,0.75)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Talk</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-[#120822] text-white transition-colors hover:border-[#C69BFF]/50 lg:hidden focus-visible:outline-2 focus-visible:outline-[#C69BFF]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileMenuOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-white/10'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden bg-[#090909]">
          <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMobile}
                  className={`flex min-h-[44px] items-center justify-between border-b border-white/10 px-2 text-base font-medium transition-colors ${
                    isActive ? 'text-[#C69BFF] font-semibold' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={closeMobile}
                className="flex min-h-[44px] w-full items-center justify-center rounded-full bg-gradient-to-r from-[#8B2FE8] to-[#315BFF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(139,47,232,0.45)]"
              >
                <span>Let&apos;s Talk</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
