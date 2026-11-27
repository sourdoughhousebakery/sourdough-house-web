# Sourdough House Bakery

Current merchandise launch status: [November 4 launch review](docs/shopify-launch-readiness-2026-11-04.md). LLC assignment, sender authentication, all 31 product categories and Texas sales-tax collection are complete. Filing/remittance arrangements still need confirming; Printful has no submitted resale certificate, so supplier exemption setup remains open. The shop remains private. The [November 4 safe checkout test](docs/shopify-shipping-order-test-2026-11-04.md) completed without paid production; payment test mode is off and Printful automatic approval is restored. See the [owner launch checklist](docs/launch-owner-checklist-2026-11-04.md). Earlier reviews: [October 25](docs/shopify-launch-readiness-2026-10-25.md) and [October 11](docs/shopify-launch-readiness-2026-10-11.md).


For this store's Printful merchandise, start with [sourdough-house-printful](/Users/mattbruce/.codex/skills/sourdough-house-printful/SKILL.md), which supplies store context and calls the store-neutral platform skills. Generic skills do not load store-specific companions.

Production Next.js site for Sourdough House Bakery, rebuilt from the v3 static prototype into a maintainable multi-route app.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- Motion
- Hotplate public menu data
- Disk or Supabase-backed admin data source

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Copy `.env.example` to `.env.local` when local overrides are needed.

```bash
NEXT_PUBLIC_SITE_URL=https://sourdough-house-web.vercel.app
HOTPLATE_CHEF_ID=sourdoughhouse43
ADMIN_DATA_SOURCE=disk
ADMIN_EMAILS=owner@example.com
```

Use `ADMIN_DATA_SOURCE=disk` for local JSON files, or `ADMIN_DATA_SOURCE=supabase` after the database has been seeded.

Use `ADMIN_EMAILS` as a comma-separated allow-list for accounts that can open `/admin`. Production denies admin access if this is empty.

Supabase-backed admin data also needs:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
```

## Project Structure

```text
app/          Routes, metadata, sitemap, robots
components/   Reusable UI and animated sections
content/      Static editable copy and fallback menu content
lib/          Site config, Hotplate adapter, admin data source boundary
types/        Shared TypeScript types
public/       Icons and static assets
archive/      Preserved prototype versions and screenshots
```

## Admin Preview

Open `/admin` locally to edit the catalog, hero, announcement, contact details, and testimonials.

By default, local edits persist to JSON files under `data/`. Set `ADMIN_DATA_SOURCE=supabase` to use the Supabase implementation instead.

## Supabase Setup

Run `supabase/schema.sql` in the Supabase SQL editor, then create a public storage bucket named `site-assets`.

Seed the current local JSON data into Supabase:

```bash
npm run seed:supabase
```

After seeding, change `ADMIN_DATA_SOURCE` to `supabase` locally or in Vercel.

## Verification

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Deployment

Production is deployed at https://sourdough-house-web.vercel.app from the GitHub repository `sourdoughhousebakery/sourdough-house-web`. Pushing `main` triggers the connected Vercel production deployment.

```bash
git push -u origin main
```

The Vercel project uses these environment variables:

- `NEXT_PUBLIC_SITE_URL`
- `HOTPLATE_CHEF_ID`
- `ADMIN_DATA_SOURCE`
- `ADMIN_EMAILS`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `SUPABASE_SECRET_KEY`

## Prototype Archive

The original static versions and screenshots are preserved under:

```text
archive/prototypes/2026-05-v1-v3/
```
