// Single source of truth for the business WhatsApp number.
// Change this constant in one place to update every WhatsApp link across the app.
export const WHATSAPP_NUMBER = '2348100723652';
export const DISPLAY_PHONE = '0810 072 3652';
export const DISPLAY_PHONE_INTL = '+234 810 072 3652';
export const TEL_HREF = `tel:+${WHATSAPP_NUMBER}`;

export const DEFAULT_ENQUIRY_MESSAGE =
  "Hello Rashy Furnitures, I'd like to make an enquiry.";

export function buildWhatsAppUrl(message: string = DEFAULT_ENQUIRY_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * Opens a pre-filled WhatsApp chat in a new tab using a temporary anchor element
 * so it avoids popup blockers and keeps target/rel semantics clean.
 */
export function openWhatsApp(message: string = DEFAULT_ENQUIRY_MESSAGE): string {
  const url = buildWhatsAppUrl(message);
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return url;
}

export function buildProductOrderMessage(params: {
  name: string;
  quantity: number;
  unitPrice: number;
  finish?: string;
  pageUrl?: string;
}): string {
  const { name, quantity, unitPrice, finish, pageUrl } = params;
  const formattedPrice = (unitPrice * quantity).toLocaleString('en-NG');
  const finishLine = finish ? ` (${finish})` : '';
  const url = pageUrl || (typeof window !== 'undefined' ? window.location.href : '');
  return `Hello Rashy Furnitures, I'd like to order: ${name}${finishLine} x ${quantity} — ₦${formattedPrice}. Link: ${url}`;
}

export function buildCartOrderMessage(
  items: Array<{ name: string; quantity: number; price: number; selectedFinish?: string }>,
  total: number
): string {
  const lines = items.map((item, idx) => {
    const finish = item.selectedFinish ? ` (${item.selectedFinish})` : '';
    const lineTotal = (item.price * item.quantity).toLocaleString('en-NG');
    return `${idx + 1}. ${item.name}${finish} x ${item.quantity} — ₦${lineTotal}`;
  });
  return [
    "Hello Rashy Furnitures, I'd like to place an order:",
    '',
    ...lines,
    '',
    `Total: ₦${total.toLocaleString('en-NG')}`,
    '',
    'Please confirm availability and delivery.',
  ].join('\n');
}

export function buildQuoteMessage(params: {
  name: string;
  phone: string;
  scope: string;
  budget: string;
  city: string;
  message: string;
}): string {
  return [
    "Hello Rashy Furnitures, I'd like to request a free quote and 3D consultation.",
    '',
    `Name: ${params.name}`,
    `Phone: ${params.phone}`,
    `Project Type: ${params.scope}`,
    `Estimated Budget: ${params.budget}`,
    `City / Location: ${params.city}`,
    params.message ? `Details: ${params.message}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
