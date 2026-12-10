# ATH — All Things Hospitality

An India-first hospitality discovery and editorial platform, built with Next.js, TypeScript and Supabase.

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using the public project URL and anon/publishable key from Supabase.
5. Run `npm run dev` and open http://localhost:3000.

Never place a Supabase service-role key in a browser variable or commit secrets to GitHub.

## Current implementation

- Responsive editorial-style ATH homepage.
- Category discovery links and directory search by approved business name.
- Basic approved listing detail route.
- Optional Supabase connection with honest empty states when not configured.
- No invented properties, ratings, images, prices, contact details or availability.

## Data assumptions

The homepage reads active top-level rows from `categories` and approved rows from `businesses`. The current listing routes query `businesses` by `slug` and `status`. Confirm these fields against the live Supabase schema before deployment. Only approved records should be publicly readable through database RLS.

## Not yet implemented

Map search, robust filters and pagination, category-to-business relationships, editorial CMS, ATH AI, admin dashboard, owner claims, automated ingestion, production monitoring and full security/accessibility testing.

National coverage requires ongoing source acquisition, deduplication and verification. The platform does not claim complete coverage.
