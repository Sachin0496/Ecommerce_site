import axios from 'axios';

// Same-origin in production; Vite proxy forwards /api in dev.
export const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// ---- Public endpoints ----
export const fetchProducts = (params = {}) =>
  api.get('/products', { params }).then((r) => r.data.products);

export const fetchFeatured = () =>
  api.get('/products/featured').then((r) => r.data.products);

export const fetchProductBySlug = (slug) =>
  api.get(`/products/${slug}`).then((r) => r.data.product);

export const fetchCombos = () =>
  api.get('/combos').then((r) => r.data.combos);

export const fetchComboBySlug = (slug) =>
  api.get(`/combos/${slug}`).then((r) => r.data.combo);

export const fetchSettings = () =>
  api.get('/settings').then((r) => r.data.settings);

export const createOrder = (payload) =>
  api.post('/orders', payload).then((r) => r.data.order);
