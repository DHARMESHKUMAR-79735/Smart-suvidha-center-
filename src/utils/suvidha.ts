import {
  BUSINESS_INFO,
  type ServiceCategoryId,
  type ServiceItem,
} from '../data/business';

export interface BookingFormInput {
  name: string;
  mobile: string;
  service: string;
  preferredTime: string;
}

export interface BookingValidationErrors {
  name?: string;
  mobile?: string;
  service?: string;
  preferredTime?: string;
}

export interface CenterStatus {
  isOpen: boolean;
  headline: string;
  detail: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceName: string): string {
  const message = `Hello Smart Suvidha Center, I want to enquire about ${serviceName}. Please share the charges and next steps.`;
  return buildWhatsAppUrl(message);
}

export function buildChecklistWhatsAppUrl(
  serviceName: string,
  checkedLabels: string[],
  totalCount: number
): string {
  const summary =
    checkedLabels.length > 0
      ? `I have ${checkedLabels.length} of ${totalCount} documents ready:\n- ${checkedLabels.join('\n- ')}\n\nPlease check and let me know when I can visit or send them here.`
      : `I am preparing documents for ${serviceName}. Please guide me on how to send them on WhatsApp.`;

  return buildWhatsAppUrl(
    `Hello Smart Suvidha Center, I checked the document checklist for *${serviceName}*.\n\n${summary}`
  );
}

export function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateBookingForm(
  input: BookingFormInput
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const normalizedPhone = normalizeIndianMobile(input.mobile);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select the service you need.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please choose a preferred visit time.';
  }

  return errors;
}

export function buildBookingMessage(input: BookingFormInput): string {
  const cleanName = input.name.trim();
  const cleanPhone = normalizeIndianMobile(input.mobile);
  return [
    'Hello Smart Suvidha Center,',
    'I would like to book a quick queue-skip slot:',
    `Name: ${cleanName}`,
    `Mobile: +91 ${cleanPhone}`,
    `Service: ${input.service}`,
    `Preferred Time: ${input.preferredTime}`,
    'Please confirm my slot and let me know which documents to send.',
  ].join('\n');
}

export function buildBookingWhatsAppUrl(input: BookingFormInput): string {
  return buildWhatsAppUrl(buildBookingMessage(input));
}

export function filterServices(
  services: ServiceItem[],
  category: ServiceCategoryId,
  query = ''
): ServiceItem[] {
  const trimmed = query.trim().toLowerCase();
  return services.filter((service) => {
    const matchesCategory = category === 'all' || service.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!trimmed) {
      return true;
    }
    return (
      service.name.toLowerCase().includes(trimmed) ||
      service.description.toLowerCase().includes(trimmed) ||
      service.categoryLabel.toLowerCase().includes(trimmed)
    );
  });
}

function getISTParts(date: Date): { dayIndex: number; hour: number; minute: number } {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '10';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

  const dayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    dayIndex: dayMap[weekday] ?? 1,
    hour: Number(hourStr) % 24,
    minute: Number(minuteStr),
  };
}

export function getCenterStatus(now: Date = new Date()): CenterStatus {
  const { dayIndex, hour, minute } = getISTParts(now);
  const minutesSinceMidnight = hour * 60 + minute;
  const openMinute = dayIndex === 0 ? 10 * 60 : 9 * 60;
  const closeMinute = 18 * 60;

  if (minutesSinceMidnight >= openMinute && minutesSinceMidnight < closeMinute) {
    return {
      isOpen: true,
      headline: 'Open Today • Closes 6 PM',
      detail: dayIndex === 0 ? 'Sunday 10 AM – 6 PM' : 'Mon–Sat 9 AM – 6 PM',
    };
  }

  if (minutesSinceMidnight < openMinute) {
    const opensLabel = dayIndex === 0 ? '10 AM' : '9 AM';
    return {
      isOpen: false,
      headline: `Opens Today • ${opensLabel}`,
      detail: 'Closes 6 PM · Send docs on WhatsApp anytime',
    };
  }

  const nextDayIsSunday = dayIndex === 6;
  return {
    isOpen: false,
    headline: nextDayIsSunday ? 'Opens Tomorrow • 10 AM' : 'Opens Tomorrow • 9 AM',
    detail: 'Send docs on WhatsApp for morning pickup',
  };
}
