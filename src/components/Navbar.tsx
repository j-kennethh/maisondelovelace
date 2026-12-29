import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROPERTY } from '../config/property';

const NAV_LINKS = [
  { label: 'Gallery', href: '#gallery' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Rates', href: '#book' },
  { label: 'Location', href: '#location' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const solidHeader = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E7DBCF]/80 shadow-[0_6px_24px_-18px_rgba(31,36,33,0.35)]'
          : 'bg-gradient-to-b from-[#1F2421]/65 via-[#1F2421]/25 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none"
          onClick={() => setMenuOpen(false)}
        >
          <img
            src={PROPERTY.logoImage}
            alt={`${PROPERTY.name} emblem`}
            className={`h-10 w-10 rounded-full object-cover ring-1 transition-all duration-300 ${
              solidHeader
                ? 'ring-[#B08968]/50'
                : 'ring-[#FAF8F5]/60 shadow-sm'
            }`}
          />
          <span
            className={`font-display text-lg font-semibold tracking-tight sm:text-xl transition-colors duration-300 ${
              solidHeader ? 'text-[#1F2421]' : 'text-[#FAF8F5]'
            }`}
          >
            {PROPERTY.name}
          </span>
        </a>

        {/* Desktop nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 ${
                solidHeader
                  ? 'text-[#3A403C] hover:text-[#9C6644]'
                  : 'text-[#FAF8F5]/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-[#9C6644] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] shadow-sm transition-all duration-200 hover:bg-[#855436] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08968] focus-visible:ring-offset-2"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href="#book"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-[#9C6644] px-4 py-2 text-xs font-semibold tracking-wide text-[#FAF8F5] shadow-sm transition hover:bg-[#855436]"
          >
            Book Now
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              solidHeader
                ? 'text-[#1F2421] hover:bg-[#F2EDE5]'
                : 'text-[#FAF8F5] hover:bg-white/15'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#E7DBCF] bg-[#FAF8F5] px-4 pb-5 pt-3 shadow-lg md:hidden animate-fade-in"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-[#1F2421] transition hover:bg-[#F2EDE5] hover:text-[#9C6644]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
