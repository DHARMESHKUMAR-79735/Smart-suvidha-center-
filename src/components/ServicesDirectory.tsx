import { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  CreditCard,
  FileBadge,
  FileText,
  Fingerprint,
  GraduationCap,
  Landmark,
  Layers,
  MessageCircle,
  PlaneTakeoff,
  Printer,
  ScanLine,
  ScrollText,
  Search,
  Smartphone,
  TrainFront,
  Vote,
  X,
  Zap,
} from 'lucide-react';
import {
  CATEGORY_TABS,
  SERVICES,
  type ServiceCategoryId,
  type ServiceIconKey,
} from '../data/business';
import { buildServiceWhatsAppUrl, filterServices } from '../utils/suvidha';

const SERVICE_ICON_MAP: Record<ServiceIconKey, typeof FileText> = {
  fingerprint: Fingerprint,
  'credit-card': CreditCard,
  vote: Vote,
  'plane-takeoff': PlaneTakeoff,
  'file-badge': FileBadge,
  'scroll-text': ScrollText,
  landmark: Landmark,
  briefcase: Briefcase,
  'graduation-cap': GraduationCap,
  award: Award,
  zap: Zap,
  'train-front': TrainFront,
  smartphone: Smartphone,
  printer: Printer,
  'scan-line': ScanLine,
  layers: Layers,
  'file-text': FileText,
};

export function ServicesDirectory() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleServices = useMemo(
    () => filterServices(SERVICES, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  return (
    <section id="services" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#DB2777]">
              Services Directory
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
              Every Digital, Government &amp; Print Service Under One Roof
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Filter by category or search for a form. Tap{' '}
              <span className="font-semibold text-slate-800">
                Enquire on WhatsApp
              </span>{' '}
              to message us with the exact service pre-filled.
            </p>
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="service-search" className="sr-only">
              Search services
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search PAN, Passport, FASTag..."
              className="min-h-[44px] w-full rounded-xl border border-pink-200/80 bg-[#FDF2F8]/50 pl-10 pr-10 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#DB2777] focus:bg-white focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear service search"
                className="absolute right-2.5 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-pink-100 hover:text-[#BE185D]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap items-center gap-2 rounded-2xl border border-pink-100 bg-[#FDF2F8]/70 p-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[40px] shrink-0 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-1 ${
                    isActive
                      ? 'bg-[#DB2777] text-white shadow-sm shadow-pink-200'
                      : 'text-slate-700 hover:bg-white hover:text-[#BE185D]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="shrink-0 text-sm font-medium text-slate-500 tabular-nums"
          >
            Showing {visibleServices.length} of {SERVICES.length} services
          </p>
        </div>

        {visibleServices.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-pink-100 bg-[#FDF2F8]/60 px-6 py-12 text-center">
            <p className="font-display text-lg font-bold text-slate-900">
              No matching service found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="mt-1.5 text-sm text-slate-600">
              Try a different keyword, or clear filters to browse all 17 services.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-xl bg-[#DB2777] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D]"
            >
              Show All Services
            </button>
          </div>
        ) : (
          <div
            data-testid="services-grid"
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleServices.map((service) => {
              const Icon = SERVICE_ICON_MAP[service.icon];
              return (
                <article
                  key={service.id}
                  data-testid="service-card"
                  className="glass-pink-card flex h-full flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-right text-xs font-medium text-slate-500">
                        {service.categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900">
                      {service.name}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-pink-100/80 pt-4">
                    <span className="text-xs font-medium text-slate-500">
                      {service.turnaround}
                    </span>
                    <a
                      href={buildServiceWhatsAppUrl(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Enquire on WhatsApp about ${service.name}`}
                      className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FDF2F8] px-3.5 py-2 text-xs font-semibold text-[#BE185D] transition-colors duration-150 hover:bg-[#DB2777] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
