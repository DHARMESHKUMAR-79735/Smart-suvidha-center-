import { useState, type FormEvent } from 'react';
import {
  CalendarClock,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES, VISIT_TIME_SLOTS } from '../data/business';
import {
  buildBookingMessage,
  buildBookingWhatsAppUrl,
  validateBookingForm,
  type BookingFormInput,
  type BookingValidationErrors,
} from '../utils/suvidha';

const INITIAL_FORM: BookingFormInput = {
  name: '',
  mobile: '',
  service: '',
  preferredTime: VISIT_TIME_SLOTS[0],
};

export function BookingSection() {
  const [form, setForm] = useState<BookingFormInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submitted, setSubmitted] = useState<{
    message: string;
    url: string;
    service: string;
    preferredTime: string;
    name: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (field: keyof BookingFormInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) {
      setSubmitted(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(null);
      return;
    }

    const message = buildBookingMessage(form);
    const url = buildBookingWhatsAppUrl(form);
    setErrors({});
    setCopied(false);
    setSubmitted({
      message,
      url,
      service: form.service,
      preferredTime: form.preferredTime,
      name: form.name.trim(),
    });
  };

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(submitted.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="book-slot" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-pink-200/80 bg-gradient-to-br from-[#FDF2F8] via-white to-[#FCE7F3]/50 shadow-lg shadow-pink-100/60">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between p-6 sm:p-9 lg:col-span-5 lg:p-10">
              <div>
                <p className="text-sm font-semibold text-[#DB2777]">
                  Quick Queue-Skip Booking
                </p>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl [text-wrap:balance]">
                  Reserve Your Slot &amp; Save Counter Time
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Fill in your visit preference below. We will generate a neat
                  WhatsApp booking message so our desk is ready for your work
                  before you arrive.
                </p>

                <ul className="mt-7 space-y-3.5 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                      <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Priority processing during your chosen time window.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      Instant confirmation reply on WhatsApp{' '}
                      <span className="whitespace-nowrap font-semibold tabular-nums text-slate-800">
                        (+91 79734 53468)
                      </span>
                      .
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] text-[#DB2777]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>
                      No online advance payment required to reserve your slot.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 border-t border-pink-200/70 pt-5 text-xs text-slate-500">
                Open Mon–Sat: 9:00 AM – 6:00 PM · Sun: 10:00 AM – 6:00 PM
              </div>
            </div>

            <div className="border-t border-pink-100 bg-white/95 p-6 sm:p-9 lg:col-span-7 lg:border-l lg:border-t-0 lg:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Your Name
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      placeholder="e.g., Harpreet Singh"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'booking-name-error' : undefined}
                      className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
                        errors.name
                          ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
                          : 'border-pink-200 focus:border-[#DB2777] focus:ring-pink-200'
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="booking-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-700"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-mobile"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="booking-mobile"
                      name="mobile"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={form.mobile}
                      onChange={(e) => handleFieldChange('mobile', e.target.value)}
                      placeholder="10-digit WhatsApp number"
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={
                        errors.mobile ? 'booking-mobile-error' : undefined
                      }
                      className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-white px-4 text-sm text-slate-900 placeholder:text-slate-400 transition-colors tabular-nums focus:outline-none focus:ring-2 ${
                        errors.mobile
                          ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
                          : 'border-pink-200 focus:border-[#DB2777] focus:ring-pink-200'
                      }`}
                    />
                    {errors.mobile && (
                      <p
                        id="booking-mobile-error"
                        role="alert"
                        className="mt-1.5 text-xs font-medium text-rose-700"
                      >
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Service Required
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => handleFieldChange('service', e.target.value)}
                    aria-invalid={Boolean(errors.service)}
                    aria-describedby={
                      errors.service ? 'booking-service-error' : undefined
                    }
                    className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-white px-4 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
                      errors.service
                        ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
                        : 'border-pink-200 focus:border-[#DB2777] focus:ring-pink-200'
                    }`}
                  >
                    <option value="">Select a service...</option>
                    {SERVICES.map((service) => (
                      <option key={service.id} value={service.name}>
                        {service.name}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p
                      id="booking-service-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-700"
                    >
                      {errors.service}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-time"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    Preferred Visit Time
                  </label>
                  <select
                    id="booking-time"
                    name="preferredTime"
                    value={form.preferredTime}
                    onChange={(e) =>
                      handleFieldChange('preferredTime', e.target.value)
                    }
                    aria-invalid={Boolean(errors.preferredTime)}
                    aria-describedby={
                      errors.preferredTime ? 'booking-time-error' : undefined
                    }
                    className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-white px-4 text-sm text-slate-900 transition-colors focus:outline-none focus:ring-2 ${
                      errors.preferredTime
                        ? 'border-rose-500 focus:border-rose-600 focus:ring-rose-200'
                        : 'border-pink-200 focus:border-[#DB2777] focus:ring-pink-200'
                    }`}
                  >
                    {VISIT_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.preferredTime && (
                    <p
                      id="booking-time-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-rose-700"
                    >
                      {errors.preferredTime}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#DB2777] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-pink-200 transition-all duration-150 hover:bg-[#BE185D] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 sm:text-base"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Book Slot / Send on WhatsApp</span>
                </button>
              </form>

              {submitted && (
                <div
                  data-testid="booking-confirmation"
                  aria-live="polite"
                  className="mt-6 rounded-2xl border border-pink-200 bg-[#FDF2F8] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#DB2777]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-base font-bold text-slate-900">
                        Slot Request Ready for {submitted.name}
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        {submitted.service} · {submitted.preferredTime}
                      </p>

                      <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-pink-100 bg-white p-3.5 font-sans text-xs leading-relaxed text-slate-700">
                        {submitted.message}
                      </pre>

                      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                        <a
                          href={submitted.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#DB2777] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#BE185D]"
                        >
                          <span>Open WhatsApp &amp; Send</span>
                          <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-pink-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-pink-50 hover:text-[#BE185D]"
                        >
                          {copied ? (
                            <>
                              <Check className="h-4 w-4 text-[#DB2777]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4" aria-hidden="true" />
                              <span>Copy Text</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
