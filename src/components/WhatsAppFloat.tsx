import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, DEFAULT_ENQUIRY_MESSAGE } from '../utils/whatsapp';

export function WhatsAppFloat() {
  return (
    <a
      href={buildWhatsAppUrl(DEFAULT_ENQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Rashy Furnitures on WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-primary-container text-on-primary shadow-[0_12px_32px_-4px_rgba(31,45,42,0.35)] border border-secondary-fixed/40 hover:bg-primary transition-all duration-200 active:scale-95"
    >
      <span className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-on-secondary shrink-0">
        <MessageCircle className="w-4 h-4" />
      </span>
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        Chat with Rashy
      </span>
    </a>
  );
}
