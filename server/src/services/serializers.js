// Shapes Prisma records into the public API contract the client expects.
// Derives available sizes/colors from variants and resolves the primary image.

export function serializeProduct(product) {
  if (!product) return null;
  const images = product.images || [];
  const variants = product.variants || [];

  const primary =
    images.find((i) => i.isPrimary) || images[0] || null;

  const sizes = [...new Set(variants.map((v) => v.size).filter(Boolean))];
  const colors = [...new Set(variants.map((v) => v.color).filter(Boolean))];

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,
    description: product.description,
    gender: product.gender,
    category: product.category,
    price: product.price,
    stockStatus: product.stockStatus,
    isActive: product.isActive,
    isFeatured: product.isFeatured,
    primaryImage: primary ? primary.imageUrl : null,
    images: images.map((i) => ({
      id: i.id,
      url: i.imageUrl,
      alt: i.altText,
      isPrimary: i.isPrimary,
    })),
    sizes,
    colors,
    variants: variants.map((v) => ({
      id: v.id,
      size: v.size,
      color: v.color,
      stockQuantity: v.stockQuantity,
    })),
    createdAt: product.createdAt,
  };
}

export function serializeCombo(combo) {
  if (!combo) return null;
  return {
    id: combo.id,
    title: combo.title,
    slug: combo.slug,
    description: combo.description,
    originalPrice: combo.originalPrice,
    comboPrice: combo.comboPrice,
    discountText: combo.discountText,
    imageUrl: combo.imageUrl,
    isActive: combo.isActive,
    items: (combo.items || []).map((it) => ({
      quantity: it.quantity,
      product: it.product
        ? { id: it.product.id, name: it.product.name, slug: it.product.slug }
        : null,
    })),
  };
}
