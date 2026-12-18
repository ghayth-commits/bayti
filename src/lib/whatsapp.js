import { CONFIG } from '@/config/site';

export function buildWaLink(phone) {
  const digits = String(phone || '').replace(/\D/g, '');
  const normalized = digits.startsWith(CONFIG.countryCode) ? digits : `${CONFIG.countryCode}${digits}`;
  return `https://wa.me/${normalized}`;
}