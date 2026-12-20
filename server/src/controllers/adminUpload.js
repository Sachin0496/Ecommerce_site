import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import multer from 'multer';
import sharp from 'sharp';
import { ApiError, asyncHandler } from '../utils/http.js';
import { UPLOAD_ROOT } from '../utils/paths.js';

const types = new Map([
  ['image/jpeg', { format: 'jpeg', extension: /\.jpe?g$/i }],
  ['image/png', { format: 'png', extension: /\.png$/i }],
  ['image/webp', { format: 'webp', extension: /\.webp$/i }],
]);
const maxBytes = 5 * 1024 * 1024;
const receive = multer({
  storage: multer.memoryStorage(),
  // Busboy fires its limit event as soon as this byte count is reached.
  limits: { fileSize: maxBytes + 1, files: 1, fields: 0, parts: 2 },
  fileFilter(req, file, done) {
    if (!types.get(file.mimetype)?.extension.test(file.originalname)) {
      return done(new ApiError(400, 'Choose a JPEG, PNG or WebP image'));
    }
    done(null, true);
  },
}).single('image');

export function receiveImage(req, res, next) {
  receive(req, res, err => {
    if (!err) return next();
    if (err.code === 'LIMIT_FILE_SIZE') return next(new ApiError(413, 'Images must be at most 5 MiB'));
    next(err instanceof ApiError ? err : new ApiError(400, 'Provide one image file'));
  });
}

export const saveImage = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'An image is required');
  let encoded;
  try {
    const image = sharp(req.file.buffer, { limitInputPixels: 25_000_000, failOn: 'warning' });
    const metadata = await image.metadata();
    if (metadata.format !== types.get(req.file.mimetype).format || metadata.pages > 1) {
      throw new Error('Unsupported format');
    }
    encoded = await image.rotate().resize({
      width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true,
    }).webp({ quality: 85 }).toBuffer();
  } catch {
    throw new ApiError(400, 'Choose a valid still JPEG, PNG or WebP image up to 25 megapixels');
  }
  const directory = path.join(UPLOAD_ROOT, 'products');
  const filename = randomUUID() + '.webp';
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), encoded, { flag: 'wx' });
  res.status(201).json({ imageUrl: '/uploads/products/' + filename });
});
