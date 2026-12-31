import { MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

export function FloatingWhatsApp() {
  return (
    <a
      href={BUSINESS_INFO.defaultWhatsAppUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Smart Suvidha Center on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#DB2777] text-white shadow-xl shadow-pink-900/25 transition-transform duration-150 hover:scale-105 hover:bg-[#BE185D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2 sm:bottom-6 sm:right-6"
    >
      <span
        aria-hidden="true"
        className="whatsapp-pulse-ring pointer-events-none absolute inset-0 rounded-full bg-[#DB2777]"
      />
      <MessageCircle className="relative h-6 w-6" aria-hidden="true" />
    </a>
  );
}
