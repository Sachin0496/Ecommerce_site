import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import bcrypt from 'bcryptjs';
import sharp from 'sharp';
import jwt from 'jsonwebtoken';

const root = fileURLToPath(new URL('..', import.meta.url));
const tmp = await mkdtemp(path.join(os.tmpdir(), 'shona-admin-'));
const password = randomBytes(24).toString('hex');
Object.assign(process.env, {
  NODE_ENV: 'production',
  DATABASE_URL: 'file:' + path.join(tmp, 'test.db').replaceAll('\\', '/'),
  UPLOAD_DIR: path.join(tmp, 'uploads'),
  JWT_SECRET: randomBytes(32).toString('hex'),
  JWT_EXPIRES_IN: '1h',
});

let server, origin, prisma, token;
async function request(route, method = 'GET', data, auth = token) {
  const headers = {};
  if (auth) headers.authorization = 'Bearer ' + auth;
  let body = data;
  if (data && !(data instanceof FormData)) {
    headers['content-type'] = 'application/json';
    body = JSON.stringify(data);
  }
  const res = await fetch(origin + '/api' + route, { method, body, headers });
  return { status: res.status, ...await res.json() };
}

before(async () => {
  await writeFile(path.join(tmp, 'test.db'), '');
  execFileSync(process.execPath, ['node_modules/prisma/build/index.js', 'migrate', 'deploy'], {
    cwd: root, stdio: 'pipe',
  });
  const { createApp } = await import('../src/app.js');
  ({ prisma } = await import('../src/lib/prisma.js'));
  await prisma.admin.create({
    data: { username: 'owner', email: 'shop@example.com', passwordHash: await bcrypt.hash(password, 4) },
  });
  server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = 'http://127.0.0.1:' + server.address().port;
});

beforeEach(async () => {
  const login = await request('/admin/login', 'POST', { identifier: 'owner', password });
  assert.equal(login.status, 200);
  token = login.token;
});

test('a legacy database must rotate its shipped password before login', async t => {
  async function rotate(value) {
    await prisma.admin.update({
      where: { username: 'owner' }, data: { passwordHash: await bcrypt.hash(value, 4) },
    });
  }
  t.after(() => rotate(password));
  await rotate('ChangeMe!2024');
  const legacy = await request('/admin/login', 'POST', {
    identifier: 'owner', password: 'ChangeMe!2024',
  });
  assert.equal(legacy.status, 401);
  assert.equal((await request('/admin/me')).status, 401);
});

after(async () => {
  server?.close();
  await prisma?.$disconnect();
  await rm(tmp, { recursive: true, force: true });
});

test('every admin resource requires a valid session, including uploads and deletes', async () => {
  for (const [method, route] of [
    ['GET', 'products'], ['POST', 'products'], ['PUT', 'products/1'], ['DELETE', 'products/1'],
    ['GET', 'combos'], ['POST', 'combos'], ['PUT', 'combos/1'], ['DELETE', 'combos/1'],
    ['GET', 'orders'], ['PATCH', 'orders/1'], ['DELETE', 'orders/1'],
    ['GET', 'settings'], ['PUT', 'settings'], ['POST', 'upload'],
  ]) {
    const res = await request('/admin/' + route, method, undefined, null);
    assert.equal(res.status, 401, method + ' ' + route);
  }
  assert.equal((await request('/admin/me', 'GET', undefined, token + 'x')).status, 401);
  const expired = jwt.sign({ ...jwt.decode(token), exp: 1 }, process.env.JWT_SECRET);
  assert.equal((await request('/admin/me', 'GET', undefined, expired)).status, 401);
  const bad = await request('/admin/login', 'POST', { identifier: 'owner', password: 'wrong' });
  assert.equal(bad.status, 401);
  const login = await request('/admin/login', 'POST', { identifier: 'shop@example.com', password });
  assert.deepEqual(login.admin, { id: 1, username: 'owner', email: 'shop@example.com' });
  assert.deepEqual((await request('/admin/me')).admin, login.admin);
});

test('production refuses the shipped JWT placeholder', () => {
  const run = spawnSync(process.execPath, ['--input-type=module', '-e', "import './src/config/env.js'"], {
    cwd: root, env: { ...process.env, JWT_SECRET: 'replace-with-a-long-random-secret' },
  });
  assert.notEqual(run.status, 0);
  assert.match(String(run.stderr), /JWT_SECRET/);
});

const product = {
  name: 'Cotton Shirt', description: 'A soft shirt', category: "Men's Casual Wear",
  price: 500, gender: 'Unisex', stockStatus: 'Active', isActive: true, isFeatured: false,
  images: [{ imageUrl: '/uploads/products/sample.svg', isPrimary: true }],
  variants: [{ size: 'M', color: 'Blue', stockQuantity: 4 }],
};

test('catalog changes are atomic and preserve products in existing combos', async () => {
  const create = await request('/admin/products', 'POST', product);
  assert.equal(create.status, 201);
  const id = create.product.id;
  assert.equal(create.product.slug, 'cotton-shirt');
  assert.equal((await request('/admin/products', 'POST', product)).status, 409);
  const update = { ...product, variants: [{ size: 'L', color: 'Red', stockQuantity: 0 }] };
  const saved = await request('/admin/products/' + id, 'PUT', update);
  assert.equal(saved.product.variants.length, 1);
  assert.equal(saved.product.variants[0].size, 'L');
  assert.equal((await request('/products/cotton-shirt')).product.primaryImage, '/uploads/products/sample.svg');
  for (const patch of [
    { price: -1 }, { variants: [] }, { variants: [...product.variants, ...product.variants] },
    { images: [{ imageUrl: '/uploads/products/../../private.png' }] },
    { images: [{ imageUrl: 'javascript:alert(1)' }] }, { category: 'Other' },
  ]) {
    assert.equal((await request('/admin/products/' + id, 'PUT', { ...product, ...patch })).status, 400);
  }
  const combo = {
    title: 'Shirt Pair', description: 'Pair of shirts', originalPrice: 1000, comboPrice: 850,
    items: [{ productId: id, quantity: 2 }], isActive: true,
  };
  const added = await request('/admin/combos', 'POST', combo);
  assert.equal(added.status, 201);
  const url = '/admin/combos/' + added.combo.id;
  assert.equal((await request(url, 'PUT', { ...combo, items: [{ productId: id + 10, quantity: 1 }] })).status, 400);
  assert.equal((await request(url, 'PUT', { ...combo, comboPrice: 900 })).combo.comboPrice, 900);
  assert.equal((await request('/admin/combos')).combos[0].items[0].productId, id);
  assert.equal((await request('/admin/products/' + id, 'DELETE')).status, 409);
  assert.equal((await request('/admin/products/' + id, 'PUT', { ...product, isActive: false })).status, 409);
  assert.equal((await request('/admin/products')).products[0].variants[0].size, 'L');
  assert.equal((await request(url, 'DELETE')).status, 200);
  assert.equal((await request('/admin/products/' + id, 'DELETE')).status, 200);
  assert.equal((await request('/admin/products/' + id, 'DELETE')).status, 404);
  assert.equal((await request('/admin/products/0', 'DELETE')).status, 400);
  assert.equal(await prisma.productVariant.count(), 0);
  assert.equal(await prisma.comboItem.count(), 0);
});

test('order changes preserve line items and settings accept only public fields', async () => {
  const { order } = await request('/orders', 'POST', {
    customerName: 'Shopper', customerPhone: '1234567890',
    items: [{ productName: 'Shirt', quantity: 2, price: 10 }],
  });
  const url = '/admin/orders/' + order.id;
  assert.equal((await request('/admin/orders')).orders[0].items[0].subtotal, 20);
  assert.equal((await request(url, 'PATCH', { status: 'Unknown' })).status, 400);
  assert.equal((await request(url, 'PATCH', { status: 'Confirmed' })).order.status, 'Confirmed');
  assert.equal((await request(url, 'DELETE')).status, 200);
  assert.equal(await prisma.orderItem.count(), 0);
  assert.equal((await request('/admin/settings', 'PUT', { id: 2, heroTitle: 'Bad' })).status, 400);
  assert.equal((await request('/admin/settings', 'PUT', { googleMapsUrl: 'javascript:bad' })).status, 400);
  const { settings } = await request('/admin/settings', 'PUT', { heroTitle: 'Summer' });
  assert.equal(settings.heroTitle, 'Summer');
  assert.equal((await request('/settings')).settings.heroTitle, 'Summer');
  assert.equal((await request('/admin/settings')).settings.id, 1);
});

test('uploads are bounded, decoded and re-encoded under a generated filename', async () => {
  function upload(bytes, mime = 'image/png', name = 'photo.png') {
    const data = new FormData();
    data.append('image', new Blob([bytes], { type: mime }), name);
    return request('/admin/upload', 'POST', data);
  }
  const bytes = await sharp({ create: { width: 4, height: 3, channels: 3, background: 'red' } }).png().toBuffer();
  assert.equal((await upload('<svg/>', 'image/svg+xml', 'bad.svg')).status, 400);
  assert.equal((await upload('<svg/>')).status, 400);
  assert.equal((await upload(bytes, 'image/jpeg', 'wrong.jpg')).status, 400);
  assert.equal((await upload(bytes, 'image/png', 'wrong.svg')).status, 400);
  assert.equal((await upload(Buffer.alloc(5 * 1024 * 1024 + 1))).status, 413);
  const atLimit = Buffer.alloc(5 * 1024 * 1024);
  bytes.copy(atLimit);
  assert.equal((await upload(atLimit)).status, 201);
  const saved = await upload(bytes, 'image/png', '../../photo.png');
  assert.equal(saved.status, 201);
  assert.match(saved.imageUrl, /^\/uploads\/products\/[a-f0-9-]+\.webp$/);
  const file = await readFile(path.join(tmp, saved.imageUrl));
  assert.equal((await sharp(file).metadata()).format, 'webp');
});

test('logout invalidates an issued token', async () => {
  assert.equal((await request('/admin/logout', 'POST')).status, 200);
  assert.equal((await request('/admin/orders')).status, 401);
});

test('repeated failed logins are throttled', async () => {
  let status;
  for (let i = 0; i < 11; i++) {
    ({ status } = await request('/admin/login', 'POST', { identifier: 'owner', password: 'bad' }));
    if (status === 429) break;
    assert.equal(status, 401);
  }
  assert.equal(status, 429);
});
