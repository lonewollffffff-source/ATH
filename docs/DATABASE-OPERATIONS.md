# ATH database operations and schema

## Existing core to preserve
The initial database work created the core business and geography tables, India and its 36 states/UTs, 56 categories, 61 attribute definitions, and (as last reported by the project owner) 785 districts covering all 36 states/UTs. Preserve these records.

## Migration policy
- Keep migrations additive and committed to this repository.
- Never drop, truncate, or bulk-rewrite production tables in routine migrations.
- Run migrations in order in Supabase SQL Editor as the database owner.
- Back up before schema changes and inspect postflight output.
- Never store service-role keys, passwords, or private credentials in GitHub.
- Imports stay staged until matched, deduplicated, reviewed and approved.
- Unknown business details remain unknown; never invent addresses, hours, ratings, amenities, prices or availability.

## Migration 003 operational layer
- Editorial articles with draft/review/published lifecycle and sponsored-content disclosure.
- Source register for editorial claims and interviews.
- Media asset register with explicit rights and approval states.
- Geography import batches and raw rows, isolated from live city/locality tables.
- Data-quality issue queue for duplicates, missing provenance and verification work.
- Public RLS is limited to published editorial and approved rights-cleared media. Import and quality records are staff-only.

## Geography import lifecycle
1. Record dataset provenance, publication/retrieval dates and SHA-256 checksum.
2. Load source rows into geography_import_rows as raw JSON plus normalized candidate names.
3. Match state and district names against existing India geography.
4. Review ambiguous matches and duplicates.
5. Only after review, promote approved settlements into existing city/locality tables through a separate audited import.
6. Record accepted/rejected counts and source attribution.

LGD local-body data is not a complete list of every settlement, hotel or hospitality business. Treat it as one official administrative source, not nationwide directory coverage.

## Verification checklist
- Confirm RLS is enabled on all seven new tables.
- Confirm anonymous users cannot read import batches, raw rows, or data-quality issues.
- Confirm published articles are visible only after publication time.
- Confirm media is public only when approved and rights-cleared.
- Test staff policies with the owner account and a non-staff account.
- Inspect indexes and triggers in Supabase before using the new tables.
