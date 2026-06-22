export const NAV = [
  { label: 'Home', to: '/' },
  {
    label: 'Products',
    to: '/products',
    children: [
      { label: "Men's Collection", to: '/products/men' },
      { label: "Women's Collection", to: '/products/women' },
      { label: 'All Products', to: '/products' },
    ],
  },
  { label: 'Combos', to: '/combos' },
  { label: 'Quality', to: '/quality' },
  { label: 'About', to: '/about' },
  { label: 'Bulk Orders', to: '/bulk-orders' },
  { label: 'Contact', to: '/contact' },
];
