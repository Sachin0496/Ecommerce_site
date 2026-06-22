import { prisma } from '../lib/prisma.js';
import { asyncHandler } from '../utils/http.js';

// Single settings row, id = 1. Returns a safe default if not yet seeded.
export async function getSettingsRow() {
  let settings = await prisma.websiteSettings.findUnique({ where: { id: 1 } });
  if (!settings) {
    settings = await prisma.websiteSettings.create({ data: { id: 1 } });
  }
  return settings;
}

// GET /api/settings — public business/contact + homepage content.
export const getPublicSettings = asyncHandler(async (req, res) => {
  const s = await getSettingsRow();
  res.json({
    settings: {
      whatsappNumber: s.whatsappNumber,
      phoneNumber: s.phoneNumber,
      email: s.email,
      address: s.address,
      googleMapsUrl: s.googleMapsUrl,
      heroTitle: s.heroTitle,
      heroSubtitle: s.heroSubtitle,
      heroBannerImage: s.heroBannerImage,
      aboutContent: s.aboutContent,
      qualityContent: s.qualityContent,
      businessInfo: s.businessInfo,
    },
  });
});
