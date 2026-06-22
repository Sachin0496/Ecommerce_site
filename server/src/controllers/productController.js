import { prisma } from '../lib/prisma.js';
import { asyncHandler, ApiError } from '../utils/http.js';
import { serializeProduct } from '../services/serializers.js';

const productInclude = {
  images: { orderBy: [{ isPrimary: 'desc' }, { id: 'asc' }] },
  variants: { orderBy: { id: 'asc' } },
};

// GET /api/products?gender=&category=&search=&sort=&size=&color=&minPrice=&maxPrice=
export const listProducts = asyncHandler(async (req, res) => {
  const { gender, category, search, sort, size, color, minPrice, maxPrice } =
    req.query;

  const where = { isActive: true };
  if (gender) where.gender = gender;
  if (category) where.category = category;
  if (search) {
    where.OR = [
      { name: { contains: search } },
      { description: { contains: search } },
    ];
  }
  if (minPrice || maxPrice) {
    where.price = {};
    if (minPrice) where.price.gte = Number(minPrice);
    if (maxPrice) where.price.lte = Number(maxPrice);
  }
  // size/color filter via related variants
  const variantSome = {};
  if (size) variantSome.size = size;
  if (color) variantSome.color = color;
  if (Object.keys(variantSome).length) where.variants = { some: variantSome };

  let orderBy = { createdAt: 'desc' };
  if (sort === 'price-asc') orderBy = { price: 'asc' };
  else if (sort === 'price-desc') orderBy = { price: 'desc' };
  else if (sort === 'latest') orderBy = { createdAt: 'desc' };

  const products = await prisma.product.findMany({
    where,
    include: productInclude,
    orderBy,
  });

  res.json({ products: products.map(serializeProduct) });
});

// GET /api/products/:slug
export const getProductBySlug = asyncHandler(async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { slug: req.params.slug },
    include: productInclude,
  });
  if (!product || !product.isActive) throw new ApiError(404, 'Product not found');
  res.json({ product: serializeProduct(product) });
});

// GET /api/products/category/:category
export const getProductsByCategory = asyncHandler(async (req, res) => {
  const products = await prisma.product.findMany({
    where: { isActive: true, category: req.params.category },
    include: productInclude,
    orderBy: { createdAt: 'desc' },
  });
  res.json({ products: products.map(serializeProduct) });
});

// GET /api/products/featured (used by home page)
export const getFeaturedProducts = asyncHandler(async (req, res) => {
  const products = await prisma.product.findMany({
    where: { isActive: true, isFeatured: true },
    include: productInclude,
    orderBy: { createdAt: 'desc' },
    take: 8,
  });
  res.json({ products: products.map(serializeProduct) });
});
