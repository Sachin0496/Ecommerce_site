import assert from 'node:assert/strict';
import { test } from 'node:test';
import { draftFor, payloadFor, removeImage } from '../src/pages/admin/records.js';

test('product edits strip database fields and preserve the primary image and zero stock', () => {
  const draft = draftFor('products', {
    id: 17, name: 'Night set', slug: 'night-set', price: 799, createdAt: 'today', isActive: false,
    images: [
      { id: 1, productId: 17, imageUrl: '/uploads/products/front.webp', isPrimary: false },
      { id: 2, productId: 17, imageUrl: '/uploads/products/back.webp', isPrimary: true },
    ],
    variants: [{ id: 3, productId: 17, size: 'S', color: 'Blue', stockQuantity: 0 }],
  });
  const saved = payloadFor('products', { ...draft, price: '800.50' });
  assert.equal(saved.id, undefined);
  assert.equal(saved.createdAt, undefined);
  assert.equal(saved.price, 800.5);
  assert.equal(saved.isActive, false);
  assert.deepEqual(saved.variants, [{ size: 'S', color: 'Blue', stockQuantity: 0 }]);
  assert.deepEqual(saved.images[1], { imageUrl: '/uploads/products/back.webp', altText: '', isPrimary: true });
  assert.equal(removeImage(draft.images, 1)[0].isPrimary, true);
  assert.equal(removeImage(draft.images, 0)[0].isPrimary, true);
  assert.equal(draft.images[0].isPrimary, false);
});

test('combo edits only send numeric product IDs, quantities and prices', () => {
  const draft = draftFor('combos', {
    id: 23, title: 'Pair', items: [{ id: 1, productId: '14', quantity: '2', product: { name: 'Shirt' } }],
    originalPrice: '850', comboPrice: '700',
  });
  const saved = payloadFor('combos', draft);
  assert.deepEqual(saved.items, [{ productId: 14, quantity: 2 }]);
  assert.equal(saved.originalPrice, 850);
  assert.equal(saved.comboPrice, 700);
  assert.equal(saved.id, undefined);
});

test('settings only include editable fields and allow clearing a banner', () => {
  const draft = draftFor('settings', { id: 1, updatedAt: 'today', heroBannerImage: '/uploads/banners/test.webp' });
  const saved = payloadFor('settings', { ...draft, heroBannerImage: '' });
  assert.equal(saved.heroBannerImage, '');
  assert.equal(saved.id, undefined);
  assert.equal(saved.updatedAt, undefined);
  assert.equal(Object.keys(saved).length, 11);
});
