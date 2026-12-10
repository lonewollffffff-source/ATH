# ATH — All Things Hospitality

ATH is an India-first hospitality discovery and editorial platform. The product is built with Next.js, TypeScript and Supabase, with a focus on verified information, clear provenance and editorial quality.

## Product principles

- India-first discovery across hospitality categories and destinations.
- Only approved directory records are shown publicly.
- Never fabricate listings, locations, contact details, amenities, ratings, prices, opening hours, photographs or availability.
- Keep unknown information unknown until a reliable source verifies it.
- Record source, retrieval and verification details for imported data.
- Review duplicates and ambiguous geography before promoting records into public tables.
- Clearly label sponsored editorial content.
- Keep private source records, import staging and operational review queues staff-only.

## Run locally

1. Install Node.js 20 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` using the public project URL and anon/publishable key from Supabase.
5. Run `npm run dev` and open http://localhost:3000.

Never place a Supabase service-role key in a browser variable or commit secrets to GitHub.

## Current implementation

- Responsive ATH editorial homepage.
- Category discovery and approved business-name search.
- Basic approved listing route.
- Editorial journal index and published-article route, backed by the additive editorial schema.
- Sponsored-content labelling on journal articles.
- Social metadata and mobile-responsive editorial layouts.
- Optional Supabase connection with honest empty states.
- GitHub Actions checks for lint and production build.

## Database status and safe rollout

The existing core geography and directory data is preserved. The current reported geography count is 36 States/UTs and 782 districts.

The additive migration in `supabase/migrations/20261211000100_ath_content_and_data_ops.sql` adds editorial, media-rights, geography-import staging and data-quality tables. It has **not** been run against the live Supabase project. Run `supabase/diagnostics/001_schema_preflight.sql` and review its complete output before applying it. The migration depends on the existing `public.is_ath_staff()` and `public.set_updated_at()` helper functions. Do not apply it if either helper or the expected core schema is absent.

Read `docs/DATABASE-OPERATIONS.md` for the import, provenance, access-control and migration rules.

## Production gates still required

- Confirm the live database schema and apply reviewed migrations.
- Configure production environment variables and deploy to a hosting provider.
- Verify Row Level Security against anonymous, authenticated and staff roles.
- Connect real, reviewed business-category relationships and geographic detail.
- Add map discovery, robust filters, pagination and full listing detail fields only after the live schema is confirmed.
- Build staff workflows for listing review, media rights, imports and data-quality triage.
- Add secure server-side ATH AI only after provider, privacy, abuse controls and grounded retrieval are configured.
- Complete accessibility, security, performance and end-to-end testing.

ATH does not claim complete national coverage. Directory coverage grows only as reliable source data is acquired, checked and approved.
