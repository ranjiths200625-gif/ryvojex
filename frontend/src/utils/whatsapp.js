import defaultBusinessConfig from '../config/businessConfig';

/**
 * Sanitize WhatsApp phone number to digits only for wa.me links.
 */
export const sanitizeWhatsAppNumber = (rawNumber) => {
  const digits = String(rawNumber || defaultBusinessConfig.whatsapp).replace(/\D/g, '');
  return digits || '919999999999';
};

/**
 * Build a prefilled WhatsApp message containing customer name,
 * selected service, project requirements, and budget if provided.
 */
export const formatWhatsAppMessage = ({
  customerName = '',
  service = '',
  requirements = '',
  budget = '',
  extraLines = [],
} = {}) => {
  const lines = [`Hello ${defaultBusinessConfig.businessName} Team,`];

  if (customerName) {
    lines.push(`*Name:* ${customerName}`);
  }
  if (service) {
    lines.push(`*Selected Service:* ${service}`);
  }
  if (budget) {
    lines.push(`*Budget:* ${budget}`);
  }
  if (requirements) {
    lines.push(`*Project Requirements:* ${requirements}`);
  }

  for (const line of extraLines) {
    if (line) lines.push(line);
  }

  if (!customerName && !service && !requirements) {
    lines.push('I would like to discuss a new creative digital project.');
  }

  return lines.join('\n');
};

/**
 * Generate a complete https://wa.me/91YOURNUMBER?text=... URL.
 */
export const buildWhatsAppUrl = (whatsappNumber, payload = {}) => {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const message = typeof payload === 'string' ? payload : formatWhatsAppMessage(payload);
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
};

/**
 * Open WhatsApp chat in a new secure tab.
 */
export const openWhatsApp = (whatsappNumber, payload = {}) => {
  const url = buildWhatsAppUrl(whatsappNumber, payload);
  window.open(url, '_blank', 'noopener,noreferrer');
};
