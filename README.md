# Asset Index (repo: propertybd.com)

A marketplace for buying, selling and renting land, flats, houses, commercial space and cars in Bangladesh.

| Part | Folder | Stack |
| --- | --- | --- |
| Website | `apps/web` | Next.js 16, React 19, Tailwind CSS 4, TypeScript |
| API | `apps/api` | Laravel 13, PHP 8.3, Sanctum tokens |
| Database | | PostgreSQL 16 |
| Local services | `docker-compose.yml` | Postgres, Redis, Meilisearch (search, week 4), MinIO (photos, week 2) |

## Run it locally

Requirements: PHP 8.3 with `pdo_pgsql`, Composer, Node 22, Docker.

```bash
# 1. Services
docker compose up -d

# 2. API on http://localhost:8000
cd apps/api
composer install
cp .env.example .env && php artisan key:generate
php artisan migrate --seed      # locations, car makes, and sample listings in local
php artisan serve

# 3. Website on http://localhost:3000
cd ../web
npm install
cp .env.example .env.local
npm run dev
```

Demo seller account (local only): `demo.seller@propertybd.test` / `password`.

## API (v1)

All routes are under `/api/v1` and return JSON.

| Method | Path | Notes |
| --- | --- | --- |
| POST | `/auth/register`, `/auth/login` | Email and password. Returns a Sanctum token. |
| POST | `/auth/logout` · GET `/auth/me` | Needs `Authorization: Bearer <token>` |
| GET | `/listings` | Filters: `vertical` (property, car), `purpose` (sale, rent), `type`, `bedrooms`, `make`, `condition`, `location` (slug, includes child areas), `q`, `min_price`, `max_price`, `sort`, `page` |
| GET | `/listings/{slug}` | Published listings only |
| POST | `/listings` | Signed in. New listings start as `pending` until moderation. |
| GET | `/me/listings` | The signed-in user's listings in every status |
| POST | `/listings/{slug}/inquiries` | Contact the seller. Sign-in optional. |
| GET | `/locations`, `/car-makes` | Reference data |

Prices are stored in whole taka. Land sizes keep the unit the seller typed (katha, decimal, bigha, sqft) plus a normalised `size_sqft`.

## Tests

```bash
cd apps/api && php artisan test     # needs the propertybd_test database
cd apps/web && npm run lint && npm run build
```

CI runs both on every pull request (`.github/workflows/ci.yml`).

## Not in this release

Paid packages, payments (bKash, SSLCommerz) and phone OTP login are planned for later releases.
