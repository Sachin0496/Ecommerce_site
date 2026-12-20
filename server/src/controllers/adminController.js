import { prisma } from '../lib/prisma.js';
import { getSettingsRow } from './settingsController.js';
import { ApiError, asyncHandler } from '../utils/http.js';
import {
  comboInput, orderStatus, parse, productInput, recordId, settingsInput, slugFor,
} from '../services/adminValidation.js';

const productInclude = {
  images: { orderBy: [{ isPrimary: 'desc' }, { id: 'asc' }] },
  variants: { orderBy: { id: 'asc' } },
};
const comboInclude = { items: { orderBy: { id: 'asc' } } };
const newest = { id: 'desc' };

export const products = asyncHandler(async (req, res) => {
  res.json({ products: await prisma.product.findMany({ include: productInclude, orderBy: newest }) });
});

export const combos = asyncHandler(async (req, res) => {
  res.json({ combos: await prisma.combo.findMany({ include: comboInclude, orderBy: newest }) });
});

export const orders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({ include: { items: true }, orderBy: newest });
  res.json({ orders });
});

export const saveProduct = asyncHandler(async (req, res) => {
  const id = req.params.id && parse(recordId, req.params.id);
  const { images, variants, ...fields } = parse(productInput, req.body);
  fields.slug = slugFor(fields.slug, fields.name);
  if (!images.some(image => image.isPrimary)) images[0].isPrimary = true;
  const data = {
    ...fields,
    images: { ...(id && { deleteMany: {} }), create: images },
    variants: { ...(id && { deleteMany: {} }), create: variants },
  };

  const product = await prisma.$transaction(async tx => {
    if (!id) return tx.product.create({ data, include: productInclude });
    if (!fields.isActive || fields.stockStatus !== 'Active') {
      const inUse = await tx.comboItem.findFirst({
        where: { productId: id, combo: { isActive: true } },
      });
      if (inUse) throw new ApiError(409, 'Disable the active combo or remove this product first');
    }
    return tx.product.update({ where: { id }, data, include: productInclude });
  });
  res.status(id ? 200 : 201).json({ product });
});

export const deleteProduct = asyncHandler(async (req, res) => {
  const id = parse(recordId, req.params.id);
  // The schema cascades combo items. Refuse to silently change a bundle's contents.
  await prisma.$transaction(async tx => {
    if (await tx.comboItem.findFirst({ where: { productId: id } })) {
      throw new ApiError(409, 'Remove this product from its combos before deleting it');
    }
    await tx.product.delete({ where: { id } });
  });
  res.json({ ok: true });
});

export const saveCombo = asyncHandler(async (req, res) => {
  const id = req.params.id && parse(recordId, req.params.id);
  const { items, ...fields } = parse(comboInput, req.body);
  fields.slug = slugFor(fields.slug, fields.title);
  const combo = await prisma.$transaction(async tx => {
    const count = await tx.product.count({
      where: {
        id: { in: items.map(item => item.productId) },
        ...(fields.isActive && { isActive: true, stockStatus: 'Active' }),
      },
    });
    if (count !== items.length) {
      throw new ApiError(400, 'Select existing products that are available for this combo');
    }
    const data = { ...fields, items: { ...(id && { deleteMany: {} }), create: items } };
    return id
      ? tx.combo.update({ where: { id }, data, include: comboInclude })
      : tx.combo.create({ data, include: comboInclude });
  });
  res.status(id ? 200 : 201).json({ combo });
});

export const deleteCombo = asyncHandler(async (req, res) => {
  await prisma.combo.delete({ where: { id: parse(recordId, req.params.id) } });
  res.json({ ok: true });
});

export const updateOrder = asyncHandler(async (req, res) => {
  const order = await prisma.order.update({
    where: { id: parse(recordId, req.params.id) },
    data: parse(orderStatus, req.body),
    include: { items: true },
  });
  res.json({ order });
});

export const deleteOrder = asyncHandler(async (req, res) => {
  await prisma.order.delete({ where: { id: parse(recordId, req.params.id) } });
  res.json({ ok: true });
});

export const settings = asyncHandler(async (req, res) => {
  res.json({ settings: await getSettingsRow() });
});

export const saveSettings = asyncHandler(async (req, res) => {
  const data = parse(settingsInput, req.body);
  const settings = await prisma.websiteSettings.upsert({
    where: { id: 1 }, create: { id: 1, ...data }, update: data,
  });
  res.json({ settings });
});
