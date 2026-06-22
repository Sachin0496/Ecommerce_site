# SHONA GARMENTS

Premium garment storefront — React (Vite) + Express + Prisma + SQLite. Customers browse and order on **WhatsApp** (no payment gateway, no customer login). A single-admin dashboard (in progress) manages products, combos, orders and site content.

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS, TanStack Query, Zustand, Framer Motion (lazy), self-hosted fonts
- **Backend:** Node/Express, Prisma ORM, SQLite, JWT + bcrypt, Multer + sharp (image pipeline)
- **Deploy:** bundled — Express serves the built frontend + uploads + API from one server

## Quick start

```bash
# 1. Install everything (root + server + client)
npm run install:all

# 2. Configure env
cp server/.env.example server/.env   # then edit secrets

# 3. Create DB schema + generate Prisma client
npm run migrate            # (server: prisma migrate deploy)
#   first time on a fresh DB use: cd server && npx prisma migrate dev

# 4. Seed admin + sample catalogue (placeholder images)
npm run seed

# 5. Run dev (server :5050 + client :5173)
npm run dev
```

Storefront dev: http://localhost:5173 · API: http://localhost:5050/api

> **Port note:** the backend uses **5050** (macOS Control Center occupies 5000). Change `PORT` in `server/.env` if needed.

## Production

```bash
npm run build     # builds client → client/dist
npm start         # Express serves API + client/dist + /uploads on $PORT
```

Set `NODE_ENV=production` and a strong `JWT_SECRET` in `server/.env`.

## Environment variables (`server/.env`)

| Var | Purpose |
|-----|---------|
| `PORT` | Server port (default 5050) |
| `DATABASE_URL` | SQLite path, e.g. `file:./data/shona.db` |
| `JWT_SECRET` / `JWT_EXPIRES_IN` | Admin auth |
| `ADMIN_EMAIL` / `ADMIN_USERNAME` / `ADMIN_PASSWORD` | Seeded admin (password stored as bcrypt hash) |
| `WHATSAPP_NUMBER` | Default business WhatsApp (editable in settings) |
| `UPLOAD_DIR` | Upload root (default `./uploads`) |
| `CLIENT_ORIGIN` | Dev CORS origin |

## Backup

SQLite + local uploads — **back up both together**:

```
server/data/shona.db
server/uploads/        (products / combos / banners)
```

Image paths in the DB must match files in `uploads/`. Restore both as a unit.

## Placeholder content

Seed data uses on-brand **SVG placeholder images** (clearly labelled) so the design looks real in development. Replace them via the admin dashboard with real product photography for production — the swap path is identical to any uploaded image.

## Project layout

```
client/   React storefront (+ admin UI, in progress)
server/   Express API, Prisma schema/migrations, uploads, seed
```

## Status

- ✅ Backend foundation, public APIs, order logging, seed
- ✅ Storefront: Home, Products/collections (filter/search/sort), Product detail, Cart + WhatsApp checkout, Combos, Quality, About, Bulk Orders, Contact
- ⏳ Admin dashboard (auth + product/combo/order/settings CRUD + image upload) — next phase
```
