// Central place for the site's WhatsApp contact details.
// Update WHATSAPP_NUMBER with the real number (international format, no "+").
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || '1234567890';

export const buildWhatsAppLink = (number, message) =>
    `https://wa.me/${number || WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
