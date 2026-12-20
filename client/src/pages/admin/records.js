export const categories = ["Men's Night Wear", "Men's Casual Wear", "Women's Night Wear", "Women's Casual Wear"];
export const orderStatuses = ['WhatsApp Initiated', 'Confirmed', 'Cancelled', 'Completed'];
export const newVariant = () => ({ size: '', color: '', stockQuantity: 0 });
export const newImage = () => ({ imageUrl: '', altText: '', isPrimary: false });
export const newItem = () => ({ productId: '', quantity: 1 });

const defaults = {
  products: {
    name: '', slug: '', description: '', gender: 'Men', category: categories[0],
    price: '', stockStatus: 'Active', isActive: true, isFeatured: false,
  },
  combos: {
    title: '', slug: '', description: '', originalPrice: '', comboPrice: '',
    discountText: '', imageUrl: '', isActive: true,
  },
  settings: {
    whatsappNumber: '', phoneNumber: '', email: '', address: '', googleMapsUrl: '',
    heroTitle: '', heroSubtitle: '', heroBannerImage: '', aboutContent: '', qualityContent: '', businessInfo: '',
  },
};

// Whitelist the writable fields at every level, including nested Prisma records.
function pick(record, schema) {
  return Object.fromEntries(Object.keys(schema).map(key => [key, record[key] ?? schema[key]]));
}

export function draftFor(section, record = {}) {
  const draft = pick(record, defaults[section]);
  if (section === 'products') {
    const images = record.images?.length ? record.images : [newImage()];
    const primary = Math.max(0, images.findIndex(image => image.isPrimary));
    draft.images = images.map((image, i) => ({ ...pick(image, newImage()), isPrimary: i === primary }));
    draft.variants = record.variants?.length ? record.variants.map(v => pick(v, newVariant())) : [newVariant()];
  }
  if (section === 'combos') {
    draft.items = record.items?.length ? record.items.map(item => pick(item, newItem())) : [newItem()];
  }
  return draft;
}

export function removeImage(images, index) {
  const remaining = images.filter((_, i) => i !== index);
  if (!remaining.length) return [{ ...newImage(), isPrimary: true }];
  if (images[index].isPrimary) remaining[0] = { ...remaining[0], isPrimary: true };
  return remaining;
}

export function payloadFor(section, draft) {
  const data = draftFor(section, draft);
  if (section === 'products') {
    data.price = Number(data.price);
    data.variants = data.variants.map(v => ({ ...v, stockQuantity: Number(v.stockQuantity) }));
  } else if (section === 'combos') {
    data.originalPrice = Number(data.originalPrice);
    data.comboPrice = Number(data.comboPrice);
    data.items = data.items.map(item => ({ productId: Number(item.productId), quantity: Number(item.quantity) }));
  }
  return data;
}
