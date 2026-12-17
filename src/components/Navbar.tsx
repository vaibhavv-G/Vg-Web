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
  {id: 'portfolio', label: 'Our Work', href: '#portfolio'},
  {id: 'pricing', label: 'Pricing', href: '#pricing'},
  {id: 'contact', label: 'Contact', href: '#contact'},
];

export const Navbar: React.FC<NavbarProps> = ({activeSection}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobile = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b-4 border-[#1b1c15] bg-[#fbfaee]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#home"
          aria-label="VG WebStudio Home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047ff]"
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
                className={`relative py-1.5 font-mono-label text-xs font-bold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[3px] after:w-full after:origin-left after:bg-[#0047ff] after:transition-transform after:duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047ff] ${
                  isActive
                    ? 'text-[#0047ff] after:scale-x-100'
                    : 'text-[#1b1c15] hover:text-[#0047ff] after:scale-x-0 hover:after:scale-x-100'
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
            className="neo-btn hidden sm:inline-flex min-h-[40px] items-center justify-center border-2 border-[#1b1c15] bg-[#ccff00] px-5 py-2 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[4px_4px_0_0_#1b1c15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047ff] whitespace-nowrap shrink-0"
          >
            <span>Let&apos;s Talk</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-11 w-11 items-center justify-center border-2 border-[#1b1c15] bg-[#ffffff] text-[#1b1c15] shadow-[3px_3px_0_0_#1b1c15] lg:hidden focus-visible:outline-2 focus-visible:outline-[#0047ff]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation-drawer"
        aria-hidden={!mobileMenuOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          mobileMenuOpen
            ? 'grid-rows-[1fr] opacity-100 border-t-2 border-[#1b1c15]'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden bg-[#f5f4e8]">
          <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={closeMobile}
                  className={`flex min-h-[44px] items-center justify-between border-b-2 border-[#1b1c15]/15 px-2 font-mono-label text-xs font-bold uppercase tracking-wider transition-colors ${
                    isActive ? 'text-[#0047ff]' : 'text-[#1b1c15] hover:text-[#0047ff]'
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
                className="neo-btn flex min-h-[44px] w-full items-center justify-center border-2 border-[#1b1c15] bg-[#ccff00] px-5 py-2.5 font-mono-label text-xs font-bold tracking-wider text-[#1b1c15] uppercase shadow-[4px_4px_0_0_#1b1c15]"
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
