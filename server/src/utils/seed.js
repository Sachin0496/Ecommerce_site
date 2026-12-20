import bcrypt from 'bcryptjs';
import fs from 'node:fs';
import path from 'node:path';

import { env } from '../config/env.js';
import { prisma } from '../lib/prisma.js';
import { UPLOAD_ROOT } from './paths.js';
import { garmentPlaceholderSVG, comboPlaceholderSVG } from './placeholders.js';

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

// Writes an SVG placeholder file and returns its public /uploads URL.
function writePlaceholder(subdir, filename, svg) {
  const dir = path.join(UPLOAD_ROOT, subdir);
  ensureDir(dir);
  fs.writeFileSync(path.join(dir, filename), svg, 'utf8');
  return `/uploads/${subdir}/${filename}`;
}

// ---- Sample catalogue (clearly placeholder; admin replaces in production) ----
const PRODUCTS = [
  {
    name: 'Ivory Cotton Night Set',
    gender: 'Women',
    category: "Women's Night Wear",
    price: 1290,
    glyph: 'pajama',
    featured: true,
    description:
      'A breathable two-piece night set in soft combed cotton. Relaxed fit with a quietly tailored finish for everyday comfort.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Blush', 'Sage'],
  },
  {
    name: 'Charcoal Lounge Pyjama',
    gender: 'Men',
    category: "Men's Night Wear",
    price: 1190,
    glyph: 'pajama',
    featured: true,
    description:
      'Mid-weight pyjama set with a clean drawstring waist and patch detailing. Made to wear well past bedtime.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal', 'Navy', 'Stone'],
  },
  {
    name: 'Soft-Wash Crew Tee',
    gender: 'Men',
    category: "Men's Casual Wear",
    price: 690,
    glyph: 'tee',
    featured: true,
    description:
      'A garment-washed crew-neck tee with a substantial hand-feel and a collar that holds its shape.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Ivory', 'Charcoal', 'Olive'],
  },
  {
    name: 'Relaxed Linen Shirt',
    gender: 'Men',
    category: "Men's Casual Wear",
    price: 1490,
    glyph: 'shirt',
    featured: true,
    description:
      'Breathable linen-blend shirt cut for an easy drape. Versatile enough for warm evenings and quiet mornings.',
    sizes: ['M', 'L', 'XL'],
    colors: ['Sand', 'White', 'Sky'],
  },
  {
    name: 'Drape Lounge Dress',
    gender: 'Women',
    category: "Women's Casual Wear",
    price: 1590,
    glyph: 'dress',
    featured: true,
    description:
      'A fluid everyday dress in a soft modal blend. Minimal seams, gentle movement, all-day ease.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Beige', 'Black', 'Terracotta'],
  },
  {
    name: 'Brushed Cotton Robe',
    gender: 'Women',
    category: "Women's Night Wear",
    price: 1690,
    glyph: 'robe',
    featured: false,
    description:
      'A wrap robe in brushed cotton with a tie belt and deep pockets. Warm without the weight.',
    sizes: ['S', 'M', 'L'],
    colors: ['Ivory', 'Dusk', 'Sage'],
  },
  {
    name: 'Everyday Jersey Co-ord',
    gender: 'Women',
    category: "Women's Casual Wear",
    price: 1390,
    glyph: 'pajama',
    featured: false,
    description:
      'A matched jersey co-ord that moves from morning errands to evening calm. Soft, structured, simple.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Stone', 'Charcoal', 'Rose'],
  },
  {
    name: 'Henley Lounge Set',
    gender: 'Men',
    category: "Men's Night Wear",
    price: 1290,
    glyph: 'pajama',
    featured: false,
    description:
      'A henley top paired with tapered lounge trousers. Considered details, unfussy comfort.',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['Navy', 'Charcoal', 'Stone'],
  },
  {
    name: 'Pima Polo',
    gender: 'Men',
    category: "Men's Casual Wear",
    price: 990,
    glyph: 'tee',
    featured: false,
    description:
      'A refined polo in Pima-blend cotton with a clean placket and a soft, durable knit.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['White', 'Bronze', 'Forest'],
  },
  {
    name: 'Satin-Trim Camisole Set',
    gender: 'Women',
    category: "Women's Night Wear",
    price: 1490,
    glyph: 'dress',
    featured: false,
    description:
      'A camisole and shorts set with a fine satin trim. Lightweight and quietly elegant.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Blush', 'Ivory', 'Black'],
  },
];

const COMBOS = [
  {
    title: 'His & Hers Night Set',
    description:
      'A coordinated pair of night sets — one his, one hers — in complementary tones. A considered gift, ready to wear.',
    originalPrice: 2480,
    comboPrice: 1990,
    discountText: 'Save ₹490',
    productNames: ['Charcoal Lounge Pyjama', 'Ivory Cotton Night Set'],
  },
  {
    title: 'Weekend Casual Bundle',
    description:
      'Two everyday essentials for him — a soft-wash crew tee and a relaxed linen shirt — at a bundled price.',
    originalPrice: 2180,
    comboPrice: 1790,
    discountText: 'Save ₹390',
    productNames: ['Soft-Wash Crew Tee', 'Relaxed Linen Shirt'],
  },
];

async function main() {
  const args = process.argv.slice(2);
  if (args.length && (args.length !== 1 || args[0] !== '--admin-only')) {
    throw new Error('Usage: node src/utils/seed.js [--admin-only]');
  }
  const password = process.env.ADMIN_PASSWORD || '';
  if (password.trim().length < 12 || password === 'ChangeMe!2024' || Buffer.byteLength(password) > 72) {
    throw new Error('Set ADMIN_PASSWORD to at least 12 characters and at most 72 UTF-8 bytes.');
  }
  const admin = {
    email: env.admin.email.trim().toLowerCase(),
    username: env.admin.username.trim(),
    passwordHash: await bcrypt.hash(password, 12),
  };
  if (!admin.email || !admin.username) throw new Error('Set an admin email and username.');

  await prisma.$transaction(async (db) => {
    const accounts = await db.admin.findMany({ select: { id: true }, take: 2 });
    if (args[0] === '--admin-only') {
      if (accounts.length > 1) throw new Error('Multiple admins exist. No credentials changed.');
      if (accounts.length) await db.admin.update({ where: { id: accounts[0].id }, data: admin });
      else await db.admin.create({ data: admin });
      return;
    }

    if (accounts.length || await db.product.count() || await db.combo.count() ||
        await db.websiteSettings.count() || await db.order.count()) {
      throw new Error('Database already populated. Use --admin-only to update the single login.');
    }
    await db.admin.create({ data: admin });
    await createCatalogue(db);
  });
  console.log('[seed] setup complete');
}

async function createCatalogue(db) {
  await db.websiteSettings.create({
    data: {
      id: 1,
      whatsappNumber: env.whatsappNumber || '919999999999',
      phoneNumber: '+91 99999 99999',
      email: 'hello@shonagarments.com',
      address: 'SHONA GARMENTS, Main Road, Your City, India',
      googleMapsUrl: 'https://maps.google.com/?q=SHONA+GARMENTS',
      heroTitle: 'Quiet luxury, made to live in.',
      heroSubtitle:
        'Premium night wear and casual wear for men and women — crafted for comfort, finished with care.',
      heroBannerImage: '',
      aboutContent:
        'SHONA GARMENTS is a garment house built on a simple belief: everyday clothing deserves the same care as occasion wear. We make night wear and casual wear that feels considered — honest fabrics, clean lines, and a fit that lasts.',
      qualityContent:
        'Every piece is cut from carefully sourced fabric, stitched to a consistent standard, and checked by hand before it reaches you. We focus on the details that wear well over time — seams, finishing, and comfort.',
      businessInfo:
        'Retail, wholesale, dealer and bulk orders welcome. Reach us on WhatsApp for availability and trade pricing.',
    },
  });
  const productBySlug = {};

  for (let i = 0; i < PRODUCTS.length; i++) {
    const p = PRODUCTS[i];
    const slug = slugify(p.name);
    const svg = garmentPlaceholderSVG({ label: p.name, glyph: p.glyph, index: i });
    const imageUrl = writePlaceholder('products', `${slug}.svg`, svg);

    // variants = size × color
    const variants = [];
    for (const size of p.sizes) {
      for (const color of p.colors) {
        variants.push({ size, color, stockQuantity: 25 });
      }
    }

    const created = await db.product.create({
      data: {
        name: p.name,
        slug,
        description: p.description,
        gender: p.gender,
        category: p.category,
        price: p.price,
        stockStatus: 'Active',
        isActive: true,
        isFeatured: p.featured,
        images: {
          create: [{ imageUrl, altText: `${p.name} — SHONA GARMENTS`, isPrimary: true }],
        },
        variants: { create: variants },
      },
    });
    productBySlug[p.name] = created;
  }
  console.log(`[seed] ${PRODUCTS.length} products created`);

  for (let i = 0; i < COMBOS.length; i++) {
    const c = COMBOS[i];
    const slug = slugify(c.title);
    const svg = comboPlaceholderSVG({ label: c.title, index: i });
    const imageUrl = writePlaceholder('combos', `${slug}.svg`, svg);

    const items = c.productNames
      .map((name) => productBySlug[name])
      .filter(Boolean)
      .map((prod) => ({ productId: prod.id, quantity: 1 }));

    await db.combo.create({
      data: {
        title: c.title,
        slug,
        description: c.description,
        originalPrice: c.originalPrice,
        comboPrice: c.comboPrice,
        discountText: c.discountText,
        imageUrl,
        isActive: true,
        items: { create: items },
      },
    });
  }
  console.log(`[seed] ${COMBOS.length} combos created`);
}

main()
  .catch((e) => {
    console.error('[seed] failed:', e.code ? 'Check the database and upload directory.' : e.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
