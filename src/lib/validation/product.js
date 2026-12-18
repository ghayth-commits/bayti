import { CONFIG } from '@/config/site';

export function validateProductInput(input) {
  const errors = [];
  const name = String(input?.name || '').trim();
  const description = String(input?.description || '').trim();
  const price = Number(input?.price_yer);
  if (!name) errors.push('name_required');
  if (name.length > CONFIG.limits.productNameMaxLength) errors.push('name_too_long');
  if (description.length > CONFIG.limits.descriptionMaxLength) errors.push('description_too_long');
  if (!Number.isFinite(price) || price < 0) errors.push('invalid_price');
  return { ok: errors.length === 0, errors, data: { name, description, price_yer: Math.round(price) } };
}