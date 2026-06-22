import { Router } from 'express';

// Admin API is built in a later phase (auth, product/combo/order/settings CRUD,
// image uploads). Placeholder keeps the app booting in the storefront phase.
const router = Router();

router.use((req, res) => {
  res.status(501).json({ error: 'Admin API not yet implemented' });
});

export default router;
