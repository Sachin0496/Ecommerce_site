import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { limitLogin, login, logout, requireAdmin } from '../middleware/adminAuth.js';
import * as admin from '../controllers/adminController.js';
import { receiveImage, saveImage } from '../controllers/adminUpload.js';
import { ApiError } from '../utils/http.js';

const router = Router();
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});
router.post('/login', limitLogin, login);
router.use(requireAdmin);
router.get('/me', (req, res) => res.json({ admin: req.admin }));
router.post('/logout', logout);

router.route('/products').get(admin.products).post(admin.saveProduct);
router.route('/products/:id').put(admin.saveProduct).delete(admin.deleteProduct);
router.route('/combos').get(admin.combos).post(admin.saveCombo);
router.route('/combos/:id').put(admin.saveCombo).delete(admin.deleteCombo);
router.get('/orders', admin.orders);
router.route('/orders/:id').patch(admin.updateOrder).delete(admin.deleteOrder);
router.route('/settings').get(admin.settings).put(admin.saveSettings);
router.post('/upload', rateLimit({
  windowMs: 60_000, limit: 30, message: { error: 'Please wait before uploading more images' },
}), receiveImage, saveImage);

router.use((err, req, res, next) => {
  if (err.code === 'P2002') return next(new ApiError(409, 'This slug is already in use'));
  if (err.code === 'P2025') return next(new ApiError(404, 'Record not found'));
  if (err.code === 'P2003') return next(new ApiError(409, 'A linked record changed. Refresh and retry'));
  next(err);
});

export default router;
