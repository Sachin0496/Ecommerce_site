import { Router } from 'express';
import {
  listProducts,
  getProductBySlug,
  getProductsByCategory,
  getFeaturedProducts,
} from '../controllers/productController.js';
import { listCombos, getComboBySlug } from '../controllers/comboController.js';
import { getPublicSettings } from '../controllers/settingsController.js';
import { createOrder } from '../controllers/orderController.js';

const router = Router();

// Products — order matters: specific paths before :slug.
router.get('/products', listProducts);
router.get('/products/featured', getFeaturedProducts);
router.get('/products/category/:category', getProductsByCategory);
router.get('/products/:slug', getProductBySlug);

// Combos
router.get('/combos', listCombos);
router.get('/combos/:slug', getComboBySlug);

// Settings
router.get('/settings', getPublicSettings);

// Orders (WhatsApp checkout logging)
router.post('/orders', createOrder);

export default router;
