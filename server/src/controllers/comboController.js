import { prisma } from '../lib/prisma.js';
import { asyncHandler, ApiError } from '../utils/http.js';
import { serializeCombo } from '../services/serializers.js';

const comboInclude = {
  items: { include: { product: true } },
};

// GET /api/combos
export const listCombos = asyncHandler(async (req, res) => {
  const combos = await prisma.combo.findMany({
    where: { isActive: true },
    include: comboInclude,
    orderBy: { createdAt: 'desc' },
  });
  res.json({ combos: combos.map(serializeCombo) });
});

// GET /api/combos/:slug
export const getComboBySlug = asyncHandler(async (req, res) => {
  const combo = await prisma.combo.findUnique({
    where: { slug: req.params.slug },
    include: comboInclude,
  });
  if (!combo || !combo.isActive) throw new ApiError(404, 'Combo not found');
  res.json({ combo: serializeCombo(combo) });
});
