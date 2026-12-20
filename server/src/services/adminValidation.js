import { z } from 'zod';
import { ApiError } from '../utils/http.js';
import { CATEGORIES, GENDERS, STOCK_STATUS, ORDER_STATUS } from '../utils/constants.js';

export function parse(schema, value) {
  const result = schema.safeParse(value);
  if (!result.success) {
    const issue = result.error.issues[0];
    const field = issue.path.join('.') || 'request';
    throw new ApiError(400, 'Invalid ' + field + ': ' + issue.message);
  }
  return result.data;
}

const positiveId = z.number().int().positive().max(2147483647);
export const recordId = z.string().regex(/^[1-9]\d*$/).transform(Number).pipe(positiveId);
export const orderStatus = z.object({ status: z.enum(ORDER_STATUS) }).strict();
const text = max => z.string().trim().max(max);
const price = z.number().finite().positive().max(1e9);
const slug = text(200).regex(/^([a-z0-9]+(-[a-z0-9]+)*)?$/).default('');
const httpsUrl = text(2048).url().refine(value => {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch {
    return false;
  }
}, 'Use an HTTPS address');
const localImage = /^\/uploads\/(products|combos|banners)\/[a-zA-Z0-9_-]+\.(webp|png|jpe?g|svg)$/;
const imageUrl = z.union([text(2048).regex(localImage), httpsUrl]);
const image = z.object({
  imageUrl, altText: text(300).default(''), isPrimary: z.boolean().default(false),
}).strict();
const variant = z.object({
  size: text(50).min(1), color: text(50).min(1), stockQuantity: z.number().int().min(0).max(1e7),
}).strict();

export const productInput = z.object({
  name: text(200).min(1), slug, description: text(5000).min(1),
  gender: z.enum(GENDERS), category: z.enum(CATEGORIES), price,
  stockStatus: z.enum(STOCK_STATUS).default('Active'),
  isActive: z.boolean().default(true), isFeatured: z.boolean().default(false),
  images: z.array(image).min(1).max(12).refine(
    rows => rows.filter(row => row.isPrimary).length <= 1, 'Choose one primary image'
  ),
  variants: z.array(variant).min(1).max(200).refine(
    rows => new Set(rows.map(v => JSON.stringify([v.size, v.color]).toLowerCase())).size === rows.length,
    'Each size and color must be unique'
  ),
}).strict();

export const comboInput = z.object({
  title: text(200).min(1), slug, description: text(5000).min(1),
  originalPrice: price, comboPrice: price, discountText: text(300).default(''),
  imageUrl: imageUrl.or(z.literal('')).default(''), isActive: z.boolean().default(true),
  items: z.array(z.object({
    productId: positiveId, quantity: z.number().int().min(1).max(999),
  }).strict()).min(1).max(50).refine(
    rows => new Set(rows.map(row => row.productId)).size === rows.length,
    'Use quantity for repeated products'
  ),
}).strict().refine(data => data.comboPrice <= data.originalPrice, 'Combo price exceeds original price');

const phone = text(30).regex(/^[+0-9() .-]*$/);
export const settingsInput = z.object({
  whatsappNumber: phone, phoneNumber: phone, email: text(254).email().or(z.literal('')),
  googleMapsUrl: httpsUrl.or(z.literal('')), address: text(1000),
  heroTitle: text(200), heroSubtitle: text(500), heroBannerImage: imageUrl.or(z.literal('')),
  aboutContent: text(10000), qualityContent: text(10000), businessInfo: text(10000),
}).partial().strict().refine(data => Object.keys(data).length > 0, 'Provide at least one setting');

export function slugFor(slug, label) {
  const value = slug || label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!value || value === 'featured') throw new ApiError(400, 'Choose a different slug');
  return value;
}
