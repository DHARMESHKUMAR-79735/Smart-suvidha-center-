import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#checklist', label: 'Checklist' },
  { href: '#book-slot', label: 'Book Slot' },
  { href: '#location', label: 'Location' },
] as const;

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-pink-100/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-6 sm:px-6 lg:h-[72px] lg:px-8">
        <a
          href="#top"
          className="flex min-w-0 shrink items-center gap-2 whitespace-nowrap rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 sm:shrink-0 sm:gap-2.5"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#DB2777] to-[#BE185D] font-display text-[11px] font-extrabold tracking-tight text-white shadow-sm shadow-pink-200 sm:h-9 sm:w-9 sm:text-xs"
          >
            {BUSINESS_INFO.monogram}
          </span>
          <span className="truncate font-display text-[15px] font-bold tracking-tight text-slate-900 sm:text-lg">
            {BUSINESS_INFO.brandName}
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative shrink-0 whitespace-nowrap rounded text-sm font-medium text-slate-600 transition-colors duration-150 hover:text-[#BE185D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-4"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-[#DB2777] transition-transform duration-150 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <a
            href={BUSINESS_INFO.defaultWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#DB2777] px-3 py-2 text-xs font-semibold text-white shadow-sm shadow-pink-200 transition-all duration-150 hover:bg-[#BE185D] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 sm:gap-2 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">WhatsApp Now</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-pink-100 text-slate-700 transition-colors hover:bg-pink-50 hover:text-[#BE185D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-pink-100 bg-white px-4 pb-4 pt-2 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-slate-700 transition-colors hover:bg-pink-50 hover:text-[#BE185D]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={BUSINESS_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex min-h-[44px] items-center rounded-xl bg-[#FDF2F8] px-3 text-sm font-semibold text-[#BE185D] tabular-nums"
            >
              Call {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
