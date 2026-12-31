import {
  Clock,
  ExternalLink,
  FileCheck2,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

const REASONS = [
  {
    icon: MessageCircle,
    title: 'Send on WhatsApp, Pick Up Ready',
    description:
      'Skip sitting in the shop for half an hour. Share your PDFs or ID photos on WhatsApp and come in only to collect crisp printouts or receipts.',
  },
  {
    icon: FileCheck2,
    title: 'Zero-Error Form Verification',
    description:
      'Every name, date of birth, photo dimension, and category field is carefully reviewed with you before final submission on government portals.',
  },
  {
    icon: ShieldCheck,
    title: 'Strict Document Privacy',
    description:
      'Your Aadhaar, PAN, marksheets, and personal files are handled confidentially and cleared from our systems after your service is completed.',
  },
  {
    icon: Printer,
    title: 'Fast Turnaround, 7 Days a Week',
    description:
      'Whether it is a Sunday college deadline or an urgent morning train ticket, our Amritsar counter stays open every day until 6:00 PM.',
  },
] as const;

export function WhyAndLocation() {
  return (
    <section
      id="location"
      className="border-t border-pink-100/80 bg-[#FDF2F8]/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-[#DB2777]">
                Why Choose Smart Suvidha Center
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                Built for Convenience, Speed &amp; Complete Peace of Mind
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Trusted by families, students, and local businesses across G.T.
                Road and Simran Avenue for clean, dependable digital work.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {REASONS.map((reason) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={reason.title}
                    className="rounded-2xl border border-pink-100 bg-white p-5 shadow-sm shadow-pink-100/40"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3.5 font-display text-base font-bold text-slate-900">
                      {reason.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {reason.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="glass-pink-card flex h-full flex-col justify-between rounded-3xl p-7 sm:p-9">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#DB2777]">
                      Visit Our Center
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-slate-900">
                      Easy Landmark Location in Amritsar
                    </h3>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FCE7F3] text-[#DB2777]">
                    <MapPin className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-6 rounded-2xl border border-pink-200 bg-[#FDF2F8] p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#BE185D]">
                    Primary Landmark
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-slate-900 sm:text-lg">
                    {BUSINESS_INFO.landmarkShort}
                  </p>
                </div>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DB2777]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Full Address
                      </p>
                      <p className="mt-0.5 text-sm leading-relaxed text-slate-600">
                        {BUSINESS_INFO.addressLine1},{' '}
                        {BUSINESS_INFO.addressLine2},{' '}
                        {BUSINESS_INFO.cityPostal}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-pink-100 pt-5">
                    <Clock
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DB2777]"
                      aria-hidden="true"
                    />
                    <div className="w-full">
                      <p className="text-sm font-semibold text-slate-900">
                        Working Hours
                      </p>
                      <dl className="mt-2 space-y-1.5 text-sm">
                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-slate-600">Monday – Saturday</dt>
                          <dd className="font-semibold text-slate-900 tabular-nums">
                            {BUSINESS_INFO.hoursWeekday}
                          </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <dt className="text-slate-600">Sunday</dt>
                          <dd className="font-semibold text-slate-900 tabular-nums">
                            {BUSINESS_INFO.hoursSunday}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-pink-100 pt-5">
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DB2777]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Phone &amp; WhatsApp
                      </p>
                      <a
                        href={BUSINESS_INFO.phoneHref}
                        className="mt-0.5 inline-block text-base font-bold text-[#BE185D] transition-colors hover:text-[#9D174D] tabular-nums"
                      >
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#DB2777] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-pink-200 transition-all duration-150 hover:bg-[#BE185D] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Get Google Maps Directions</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-pink-200 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-[#DB2777] hover:bg-[#FDF2F8] hover:text-[#BE185D]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#DB2777]" aria-hidden="true" />
                  <span>Call Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
