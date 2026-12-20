import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import PageLoader from './components/common/PageLoader.jsx';

// Route-level code splitting — each page is its own chunk.
const Admin = lazy(() => import('./pages/admin/Admin.jsx'));
const Home = lazy(() => import('./pages/public/Home.jsx'));
const Products = lazy(() => import('./pages/public/Products.jsx'));
const ProductDetail = lazy(() => import('./pages/public/ProductDetail.jsx'));
const Combos = lazy(() => import('./pages/public/Combos.jsx'));
const Quality = lazy(() => import('./pages/public/Quality.jsx'));
const About = lazy(() => import('./pages/public/About.jsx'));
const BulkOrders = lazy(() => import('./pages/public/BulkOrders.jsx'));
const Contact = lazy(() => import('./pages/public/Contact.jsx'));
const Cart = lazy(() => import('./pages/public/Cart.jsx'));
const NotFound = lazy(() => import('./pages/public/NotFound.jsx'));

export default function App() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="admin" element={<Admin />} />
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="products/men" element={<Products scope="men" />} />
          <Route path="products/women" element={<Products scope="women" />} />
          <Route path="products/:slug" element={<ProductDetail />} />
          <Route path="combos" element={<Combos />} />
          <Route path="quality" element={<Quality />} />
          <Route path="about" element={<About />} />
          <Route path="bulk-orders" element={<BulkOrders />} />
          <Route path="contact" element={<Contact />} />
          <Route path="cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
