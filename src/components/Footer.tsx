import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#DB2777] font-display text-xs font-extrabold text-white"
              >
                {BUSINESS_INFO.monogram}
              </span>
              <div>
                <p className="font-display text-lg font-bold leading-tight text-white">
                  {BUSINESS_INFO.brandName}
                </p>
                <p className="text-xs font-medium text-pink-300">
                  {BUSINESS_INFO.brandHindi}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {BUSINESS_INFO.tagline}. Trusted cyber cafe, E-District Punjab
              helpdesk, and online form documentation center on G.T. Road.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href="#services"
                  className="text-slate-400 transition-colors hover:text-pink-300"
                >
                  All Services
                </a>
              </li>
              <li>
                <a
                  href="#checklist"
                  className="text-slate-400 transition-colors hover:text-pink-300"
                >
                  Document Checklist
                </a>
              </li>
              <li>
                <a
                  href="#book-slot"
                  className="text-slate-400 transition-colors hover:text-pink-300"
                >
                  Book Queue-Skip Slot
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  className="text-slate-400 transition-colors hover:text-pink-300"
                >
                  Address &amp; Directions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold text-white">
              Contact &amp; Hours
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-pink-400"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-semibold text-white transition-colors hover:text-pink-300 tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-pink-400"
                  aria-hidden="true"
                />
                <a
                  href={BUSINESS_INFO.defaultWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-pink-300"
                >
                  Chat &amp; Send Documents on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-pink-400"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">
                  Shop No. 4, 5, 6, Simran Avenue, Back side of Tanishq
                  Showroom, G.T. Road, Amritsar 143001
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© Smart Suvidha Center, Amritsar</p>
          <p className="tabular-nums">
            Mon–Sat: {BUSINESS_INFO.hoursWeekday} · Sun:{' '}
            {BUSINESS_INFO.hoursSunday}
          </p>
        </div>
      </div>
    </footer>
  );
}
