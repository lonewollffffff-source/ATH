# ATH — All Things Hospitality

An editorial-style Next.js starter for an India-first hospitality discovery platform.

## Run locally

1. Install Node.js 20 or later.
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and public anon/publishable key.
5. Run `npm run dev` and open http://localhost:3000.

## Important database notes

The homepage expects:
- `categories`: `id`, `name`, `slug`, `is_active`, `parent_id`
- `businesses`: `id`, `name`, `slug`, `status`

These are assumptions based on the planned ATH schema and must be checked against the live Supabase project before deployment. Only approved listings are queried. The starter does not seed fictional businesses, ratings, photos, or contact details.

Never put a Supabase service-role key in browser environment variables or commit secrets to GitHub. Use only the public anon/publishable key in `NEXT_PUBLIC_` variables.

## Current scope

This is a starter foundation, not a finished production platform. Search, maps, individual listing pages, ATH AI, admin workflows, editorial CMS, and full QA/security review remain to be implemented.
