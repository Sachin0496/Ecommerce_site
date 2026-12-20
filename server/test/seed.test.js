import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const cwd = fileURLToPath(new URL('..', import.meta.url));

test('setup protects existing data and only rotates credentials explicitly', async (t) => {
  const dir = await mkdtemp(join(tmpdir(), 'shona-seed-'));
  const db = join(dir, 'shop.db');
  const env = {
    ...process.env,
    NODE_ENV: 'production',
    JWT_SECRET: randomBytes(32).toString('hex'),
    DATABASE_URL: 'file:' + db.replaceAll('\\', '/'),
    UPLOAD_DIR: join(dir, 'media'),
    ADMIN_USERNAME: 'shopowner',
    ADMIN_EMAIL: 'owner@example.test',
    ADMIN_PASSWORD: randomBytes(24).toString('hex'),
  };
  const prisma = new PrismaClient({ datasourceUrl: env.DATABASE_URL });
  t.after(async () => {
    await prisma.$disconnect();
    await rm(dir, { recursive: true, force: true });
  });
  await writeFile(db, '');
  execFileSync(process.execPath, ['node_modules/prisma/build/index.js', 'migrate', 'deploy'], {
    cwd,
    env,
    stdio: 'pipe',
  });
  const seed = (password, ...flags) =>
    spawnSync(process.execPath, ['src/utils/seed.js', ...flags], {
      cwd,
      env: { ...env, ADMIN_PASSWORD: password },
      encoding: 'utf8',
    });

  for (const password of ['', 'weak', '🔥'.repeat(19)]) {
    assert.notEqual(seed(password).status, 0);
  }
  assert.equal(await prisma.admin.count(), 0);
  const first = seed(env.ADMIN_PASSWORD);
  assert.equal(first.status, 0, first.stderr);
  const product = await prisma.product.findFirstOrThrow();
  const original = await prisma.admin.findFirstOrThrow();
  await prisma.product.update({ where: { id: product.id }, data: { name: 'Edited in shop' } });
  const newPassword = randomBytes(24).toString('hex');
  const rerun = seed(newPassword);
  assert.notEqual(rerun.status, 0);
  assert.match(rerun.stderr, /populated/i);
  assert.equal((await prisma.admin.findFirstOrThrow()).passwordHash, original.passwordHash);
  const rotate = seed(newPassword, '--admin-only');
  assert.equal(rotate.status, 0, rotate.stderr);
  assert.ok(await bcrypt.compare(newPassword, (await prisma.admin.findFirstOrThrow()).passwordHash));
  assert.equal(await prisma.admin.count(), 1);
  assert.equal(
    (await prisma.product.findUniqueOrThrow({ where: { id: product.id } })).name,
    'Edited in shop',
  );
});
