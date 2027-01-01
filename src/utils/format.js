export const HAREVENT_WHATSAPP = '919876543210';

export function formatINR(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return 'Price on request';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildWhatsAppLink({ phone = HAREVENT_WHATSAPP, message }) {
  const cleanPhone = String(phone).replace(/\D/g, '') || HAREVENT_WHATSAPP;
  const encoded = encodeURIComponent(
    message || 'Hi HarEvent team! I would like to inquire about event vendors.'
  );
  return `https://wa.me/${cleanPhone}?text=${encoded}`;
}
