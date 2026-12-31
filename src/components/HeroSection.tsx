import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO, TRUST_HIGHLIGHTS } from '../data/business';
import { getCenterStatus } from '../utils/suvidha';

const TRUST_ICONS = [Clock, Printer, ShieldCheck, FileCheck2];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Send docs on WhatsApp',
    detail: 'Share clear phone photos or PDFs from home—no pen drives needed.',
  },
  {
    step: '02',
    title: 'Accurate online filing',
    detail: 'Forms double-checked for spelling, photo size, and portal rules.',
  },
  {
    step: '03',
    title: 'Ready print & pickup',
    detail: 'Visit Shop 4–6, Simran Avenue only when your receipt is ready.',
  },
] as const;

export function HeroSection() {
  const status = getCenterStatus();

  return (
    <section
      id="top"
      className="hero-glow relative overflow-x-clip border-b border-pink-100/70 pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-[#FDF2F8] px-3.5 py-1.5 text-xs font-semibold text-[#BE185D] sm:text-sm">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen ? 'bg-[#DB2777]' : 'bg-slate-400'
                  }`}
                />
                <span>{status.headline}</span>
              </div>
              <span className="text-sm font-medium text-slate-600">
                {BUSINESS_INFO.brandHindi} · Amritsar
              </span>
            </div>

            <h1 className="max-w-2xl font-display text-[clamp(2.15rem,4.5vw,3.6rem)] font-extrabold leading-[1.1] tracking-tight text-slate-900 [text-wrap:balance]">
              Skip the Long Queues. Get Your Paperwork Done{' '}
              <span className="text-[#DB2777]">Fast &amp; Stress-Free.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {BUSINESS_INFO.tagline}. From Aadhaar, PAN &amp; Passport to Punjab
              E-District certificates, Govt job forms, tickets, and high-speed
              prints—send documents on WhatsApp and pick up ready copies.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={BUSINESS_INFO.defaultWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-[#DB2777] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-200/80 transition-all duration-150 hover:bg-[#BE185D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 sm:text-base"
              >
                <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Send Documents on WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-pink-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition-all duration-150 hover:border-[#DB2777] hover:bg-[#FDF2F8] hover:text-[#BE185D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 sm:text-base tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#DB2777]" aria-hidden="true" />
                <span>Call Now</span>
                <span className="hidden text-slate-500 sm:inline">
                  · {BUSINESS_INFO.phoneDisplay}
                </span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
              <a
                href="#checklist"
                className="inline-flex items-center gap-1.5 font-medium text-[#BE185D] transition-colors hover:text-[#9D174D]"
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Check required documents</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="hidden text-pink-200 sm:inline">
                |
              </span>
              <a
                href="#book-slot"
                className="inline-flex items-center gap-1.5 font-medium text-slate-700 transition-colors hover:text-[#BE185D]"
              >
                <CalendarClock className="h-4 w-4 text-[#DB2777]" aria-hidden="true" />
                <span>Book a quick pickup slot</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="glass-pink-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7">
              <div>
                <div className="flex items-start justify-between gap-4 border-b border-pink-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold text-[#BE185D]">
                      WhatsApp Express Desk
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-900">
                      How Smart Suvidha Works
                    </h2>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FCE7F3] text-[#DB2777]">
                    <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                <ol className="mt-6 space-y-5">
                  {WORKFLOW_STEPS.map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-pink-200/80 bg-[#FDF2F8] font-display text-xs font-bold text-[#BE185D] tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-slate-900 sm:text-[15px]">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between gap-3 border-t border-pink-100 pt-4 text-xs text-slate-600">
                  <span className="font-medium text-slate-500">Timings</span>
                  <span className="font-semibold text-slate-800 tabular-nums">
                    Mon–Sat 9 AM–6 PM · Sun 10 AM–6 PM
                  </span>
                </div>

                <div className="rounded-xl border border-pink-100 bg-[#FDF2F8]/80 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-500">
                        Easy Landmark · G.T. Road
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900">
                        Back side of Tanishq Showroom
                      </p>
                      <p className="text-xs text-slate-600">
                        Opp. Hotel Euro 98, Simran Avenue, Amritsar
                      </p>
                    </div>
                    <a
                      href={BUSINESS_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-pink-200 bg-white px-3 py-2 text-xs font-semibold text-[#BE185D] transition-colors hover:bg-pink-50"
                    >
                      Directions
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = TRUST_ICONS[idx];
            return (
              <div
                key={item.label}
                className="flex items-center gap-3.5 rounded-2xl border border-pink-100 bg-white/90 px-4 py-3.5 shadow-sm shadow-pink-100/50"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-slate-900">
                    {item.label}
                  </p>
                  <p className="truncate text-xs text-slate-600">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
