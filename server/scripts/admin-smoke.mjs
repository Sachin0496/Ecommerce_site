import { chromium } from 'playwright-core';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { execFileSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { once } from 'node:events';
import assert from 'node:assert/strict';

const cwd = fileURLToPath(new URL('..', import.meta.url));
const tmp = mkdtempSync(join(tmpdir(), 'shop-e2e-'));
const database = join(tmp, 'e2e.db');
writeFileSync(database, '');
Object.assign(process.env, {
  DATABASE_URL: 'file:' + database.replaceAll('\\', '/'),
  JWT_SECRET: randomBytes(40).toString('hex'),
  ADMIN_PASSWORD: randomBytes(18).toString('hex'),
  ADMIN_USERNAME: 'e2e',
  ADMIN_EMAIL: 'test@example.test',
  NODE_ENV: 'production',
  UPLOAD_DIR: join(tmp, 'media'),
  TMPDIR: tmp,
});
function run(...args) {
  execFileSync(process.execPath, args, { cwd, stdio: 'pipe' });
}
let browser, server, prisma, page;
try {
  run('node_modules/prisma/build/index.js', 'migrate', 'deploy');
  run('src/utils/seed.js');
  const { createApp } = await import('../src/app.js');
  ({ prisma } = await import('../src/lib/prisma.js'));
  server = createApp().listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ channel: 'chrome', headless: true });
  page = await browser.newPage({ viewport: { width: 1280, height: 920 } });
  page.setDefaultTimeout(12000);
  const jsErrors = [];
  page.on('pageerror', (e) => jsErrors.push(e.message));
  page.on('response', (res) => {
    if (res.status() >= 400) console.log(res.status(), new URL(res.url()).pathname);
  });
  await page.route('**/*', (route) =>
    route
      .request()
      .url()
      .startsWith(base + '/')
      ? route.continue()
      : route.abort(),
  );
  const button = (name) => page.getByRole('button', { name, exact: true });
  const click = async (name) => button(name).click();
  const field = (name) => page.getByLabel(name, { exact: true });
  const fill = async (name, value) => field(name).fill(String(value));
  const after = async (operation, method, path) => {
    const [res] = await Promise.all([
      page.waitForResponse(
        (r) => r.request().method() === method && new URL(r.url()).pathname === '/api/admin/' + path,
      ),
      operation(),
    ]);
    if (!res.ok()) throw new Error([res.status(), await res.text()].join(' '));
    console.log('PASS', method, path, res.status());
    return res.json();
  };
  await page.goto(base + '/admin');
  await fill('Username or email', 'e2e');
  await fill('Password', process.env.ADMIN_PASSWORD);
  const { token } = await after(() => click('Sign in'), 'POST', 'login');
  await button('Add product').waitFor();
  await page.getByText('Ivory Cotton Night Set', { exact: true }).waitFor();

  assert.ok(
    !(await page.evaluate(() => JSON.stringify([localStorage, sessionStorage]))).includes(token),
  );
  await click('Add product');
  await fill('Product name', 'Rain shirt');
  await fill('Description', 'A test garment.');
  await fill('Price (₹)', 420);
  await fill('Size', 'M');
  await fill('Colour', 'Indigo');
  await fill('Stock quantity', 23);
  const image = await sharp({ create: { width: 32, height: 32, channels: 3, background: '#36719e' } })
    .png()
    .toBuffer();
  const { imageUrl } = await after(
    () =>
      page
        .locator('input[type=file]')
        .first()
        .setInputFiles({ name: 'shirt.png', mimeType: 'image/png', buffer: image }),
    'POST',
    'upload',
  );
  const img = await fetch(base + imageUrl);
  assert.equal(img.status, 200);
  assert.match(img.headers.get('content-type'), /image\/webp/);
  await after(() => click('Save product'), 'POST', 'products');
  await button('Edit Rain shirt').waitFor();
  const list = async (route) => (await (await fetch(base + '/api/' + route)).json())[route];
  const product = (await list('products')).find((p) => p.name === 'Rain shirt');
  assert.equal(product.primaryImage, imageUrl);
  assert.equal(product.variants[0].stockQuantity, 23);
  await click('Edit Rain shirt');
  await fill('Price (₹)', 449);
  await after(() => click('Save product'), 'PUT', 'products/' + product.id);
  assert.equal((await list('products')).find((p) => p.id === product.id).price, 449);
  await click('Combos');
  await click('Add combo');
  await fill('Combo title', 'Rain duo');
  await fill('Description', 'Two shirts.');
  await fill('Original price (₹)', 898);
  await fill('Combo price (₹)', 799);
  await field('Product').selectOption(String(product.id));
  await fill('Quantity', 2);
  await after(() => click('Save combo'), 'POST', 'combos');
  const combo = (await list('combos')).find((p) => p.title === 'Rain duo');
  assert.equal(combo.items[0].quantity, 2);
  await click('Edit Rain duo');
  await fill('Combo price (₹)', 775);
  await after(() => click('Save combo'), 'PUT', 'combos/' + combo.id);
  assert.equal((await list('combos')).find((p) => p.id === combo.id).comboPrice, 775);
  const checkout = await fetch(base + '/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customerName: 'Demo Customer',
      customerPhone: '5550100',
      items: [{ productId: product.id, productName: product.name, price: 449, quantity: 1 }],
    }),
  });
  assert.equal(checkout.status, 201);
  const { order } = await checkout.json();
  await click('Orders');
  await after(
    () =>
      page.getByRole('combobox', { name: 'Status for order #' + order.id }).selectOption('Confirmed'),
    'PATCH',
    'orders/' + order.id,
  );
  assert.equal((await prisma.order.findUnique({ where: { id: order.id } })).status, 'Confirmed');
  await click('Settings');
  await fill('Hero title', 'Seasonal cotton');
  await after(() => click('Save settings'), 'PUT', 'settings');
  assert.equal((await list('settings')).heroTitle, 'Seasonal cotton');
  page.on('dialog', (dialog) => dialog.accept());
  for (const [section, item, id] of [
    ['Orders', 'order #' + order.id, order.id],
    ['Combos', 'Rain duo', combo.id],
    ['Products', 'Rain shirt', product.id],
  ]) {
    await click(section);
    await after(() => click('Delete ' + item), 'DELETE', section.toLowerCase() + '/' + id);
  }
  assert.ok(!(await list('products')).some((p) => p.id === product.id));
  assert.ok(!(await list('combos')).some((p) => p.id === combo.id));
  assert.equal(await prisma.order.count(), 0);
  await after(() => click('Sign out'), 'POST', 'logout');
  await button('Sign in').waitFor();
  assert.equal(
    (await fetch(base + '/api/admin/me', { headers: { Authorization: 'Bearer ' + token } })).status,
    401,
  );
  assert.deepEqual(jsErrors, []);
  console.log('PASS storefront visibility, logout invalidation, no runtime errors');
} finally {
  await browser?.close();
  server?.closeAllConnections();
  server?.close();
  await prisma?.$disconnect();
  rmSync(tmp, { recursive: true, force: true });
}
