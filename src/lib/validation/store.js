import { CONFIG } from '@/config/site';
import { isValidYemeniPhone, normalizePhone } from '@/lib/auth/otp';

export function validateStoreInput(input) {
  const errors = [];
  const name = String(input?.name || '').trim();
  const description = String(input?.description || '').trim();
  const whatsapp = normalizePhone(String(input?.whatsapp_number || '').trim());
  if (!name) errors.push('name_required');
  if (name.length > CONFIG.limits.storeNameMaxLength) errors.push('name_too_long');
  if (description.length > CONFIG.limits.descriptionMaxLength) errors.push('description_too_long');
  if (!whatsapp || !isValidYemeniPhone(whatsapp)) errors.push('invalid_whatsapp');
  return { ok: errors.length === 0, errors, data: { name, description, whatsapp_number: whatsapp } };
}