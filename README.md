# SHONA GARMENTS

A garment storefront with a single-admin dashboard. Customers browse products
and combos, then continue to WhatsApp to place an order. The store records
the order request. It does not collect payments.

The React client uses Vite and Tailwind CSS. Express serves the API, uploaded
images and the production build. Prisma stores catalogue, account and order
data in SQLite.

## Upgrading an existing checkout

**Back up your database and uploaded images outside the checkout before switching
branches or pulling this change.** Earlier versions tracked the development
database at `server/prisma/data/shona.db`. Git can remove that tracked copy
when applying this change. The new version ignores local databases and uploads.

1. Stop the server, copy your database and uploads together, then update the code.
2. Restore your database at the configured path and restore the matching upload
   directory. For SQLite, a relative `file:` path resolves from `server/prisma/`.
3. Install dependencies and run migrations as below. Use a fresh JWT secret
   and replace any demonstration credentials. Previously committed data remains
   in Git history.
4. To set up or rotate the single login without replacing your catalogue, set
   `ADMIN_EMAIL`, `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `server/.env`, then run
   `npm --prefix server run seed -- --admin-only`. Remove the setup password
   from the environment afterwards. Rotate `JWT_SECRET` to invalidate old sessions.

## Fresh install

Use a supported Node.js LTS release and run the following from the repository root.

```sh
npm run install:all
cp server/.env.example server/.env
```

Edit `server/.env` before proceeding. Choose a unique admin username and email,
a strong password of at least 12 characters and at most 72 UTF-8 bytes, and an
independent random JWT signing secret. Generate the latter with
`openssl rand -hex 32`. Keep these values out of version control.

```sh
npm --prefix server run generate
npm run migrate
```

Choose one setup command.

| Goal | Command |
| --- | --- |
| Create an admin and sample catalogue in an empty database | `npm run seed` |
| Create an admin for an empty shop or rotate the existing account | `npm --prefix server run seed -- --admin-only` |

The sample command refuses a populated database. It generates labelled
placeholder images for development. Replace sample contact details and images
before making a shop public.

Start development with `npm run dev`. Open the [store](http://localhost:5173/)
or [admin dashboard](http://localhost:5173/admin). The Vite proxy uses port 5050
for Express.

## Managing the shop

Sign in at `/admin` with the configured username or email and password.
The dashboard keeps its session in memory. Refreshing the page requires a new login.
Signing out revokes all active sessions for the single admin account.

- **Products** lets you edit prices, visibility, featured status, stock, size and
  colour variants, and product images. Upload a JPEG, PNG or WebP image up to
  5 MiB and 25 megapixels. The server stores a resized WebP. Removing an image
  from a listing leaves the file on disk so other listings keep working.
- **Combos** groups products with quantities, an original price and a sale price.
- **Orders** shows submitted customer details and order items. Check each
  request against the current catalogue and the WhatsApp conversation before
  confirming it. A recorded request is not proof of payment.
- **Settings** controls public contact details, the homepage and business copy.

## Deployment and backups

Set `NODE_ENV=production`, configure HTTPS at your proxy, then run
`npm run build` and `npm start`. The production server serves the built client,
API and uploads from the same origin. Keep the database and uploads on persistent
storage. Back them up together with the server stopped.

| Setting | Purpose |
| --- | --- |
| `DATABASE_URL` | SQLite URL. The sample `file:./data/shona.db` points to `server/prisma/data/shona.db`. |
| `UPLOAD_DIR` | Absolute path or directory relative to `server/`, default `./uploads`. |
| `PORT`, `CLIENT_ORIGIN` | HTTP port and allowed development client origin. |
| `JWT_SECRET`, `JWT_EXPIRES_IN` | Signing secret and admin session lifetime. |
| `ADMIN_EMAIL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` | Credentials consumed during account setup. |
| `WHATSAPP_NUMBER` | Initial contact number for the sample shop. |

## Verification

```sh
npm --prefix server test
node --test client/tests/*.test.js
npm --prefix client run build
```

Server tests use temporary SQLite files and upload directories. They leave an
existing shop untouched.

For a complete browser check, install Google Chrome and build the client first.
Run `npm --prefix server run test:admin-ui`. It starts a loopback server,
creates its own credentials and database, and exercises sign-in, file upload,
catalogue changes, order management, settings and sign-out. It blocks external
browser requests and removes its temporary shop when it finishes.
