-- ATH additive database layer; preserve existing business and geography data.
-- Run after core migrations 001, 002A and 002B as the Supabase database owner.
begin;
create table if not exists public.editorial_articles (
 id uuid primary key default gen_random_uuid(), slug text not null unique, title text not null,
 dek text, body_markdown text not null default '', section text not null default 'Hospitality',
 author_name text, status text not null default 'draft' check (status in ('draft','in_review','approved','published','archived')),
 is_sponsored boolean not null default false, sponsor_name text, published_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 constraint editorial_published_requires_date check (status <> 'published' or published_at is not null)
);
create index if not exists editorial_articles_publication_idx on public.editorial_articles(status,published_at desc);
create index if not exists editorial_articles_section_idx on public.editorial_articles(section,status);
drop trigger if exists editorial_articles_set_updated_at on public.editorial_articles;
create trigger editorial_articles_set_updated_at before update on public.editorial_articles for each row execute function public.set_updated_at();
create table if not exists public.editorial_article_sources (
 id uuid primary key default gen_random_uuid(), article_id uuid not null references public.editorial_articles(id) on delete cascade,
 source_name text not null, source_url text not null,
 source_type text not null default 'reference' check (source_type in ('reference','official_statement','interview','research','image_rights')),
 attribution text, accessed_at timestamptz not null default now(), notes text, created_at timestamptz not null default now(),
 constraint editorial_source_url_nonempty check (length(trim(source_url)) > 0)
);
create index if not exists editorial_article_sources_article_idx on public.editorial_article_sources(article_id);
create table if not exists public.ath_media_assets (
 id uuid primary key default gen_random_uuid(), storage_provider text, storage_path text, public_url text,
 alt_text text not null default '', caption text, credit_line text, source_url text,
 rights_status text not null default 'unknown' check (rights_status in ('unknown','owned','licensed','public_domain','permission_granted','restricted')),
 license_name text, license_url text,
 approval_status text not null default 'pending' check (approval_status in ('pending','approved','rejected')),
 verified_by uuid, verified_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
 constraint media_asset_has_location check (storage_path is not null or public_url is not null)
);
create index if not exists ath_media_assets_review_idx on public.ath_media_assets(approval_status,rights_status);
drop trigger if exists ath_media_assets_set_updated_at on public.ath_media_assets;
create trigger ath_media_assets_set_updated_at before update on public.ath_media_assets for each row execute function public.set_updated_at();
create table if not exists public.editorial_article_media (
 article_id uuid not null references public.editorial_articles(id) on delete cascade,
 media_asset_id uuid not null references public.ath_media_assets(id) on delete restrict,
 display_order integer not null default 0, usage_note text, primary key(article_id,media_asset_id)
);
create index if not exists editorial_article_media_order_idx on public.editorial_article_media(article_id,display_order);
-- Geography is staged; promotion to live city/locality tables requires a separate reviewed import.
create table if not exists public.geography_import_batches (
 id uuid primary key default gen_random_uuid(), source_name text not null, dataset_name text not null, source_url text,
 source_published_at date, retrieved_at timestamptz not null default now(), file_sha256 text,
 status text not null default 'received' check (status in ('received','staged','reviewing','approved','rejected','completed')),
 rows_received integer not null default 0 check (rows_received >= 0), rows_accepted integer not null default 0 check (rows_accepted >= 0),
 rows_rejected integer not null default 0 check (rows_rejected >= 0), notes text, created_by uuid, created_at timestamptz not null default now(),
 constraint geography_batch_checksum_format check (file_sha256 is null or file_sha256 ~ '^[0-9a-fA-F]{64}$')
);
create index if not exists geography_import_batches_status_idx on public.geography_import_batches(status,retrieved_at desc);
create table if not exists public.geography_import_rows (
 id uuid primary key default gen_random_uuid(), batch_id uuid not null references public.geography_import_batches(id) on delete cascade,
 source_row_number integer not null check (source_row_number > 0), state_name text, district_name text, subdistrict_name text,
 local_body_name text, settlement_name text, pincode text, raw_record jsonb not null default '{}'::jsonb,
 review_status text not null default 'pending' check (review_status in ('pending','matched','needs_review','accepted','rejected')),
 matched_state_id uuid, matched_district_id uuid, matched_city_id uuid, review_notes text, reviewed_by uuid, reviewed_at timestamptz,
 created_at timestamptz not null default now(), unique(batch_id,source_row_number)
);
create index if not exists geography_import_rows_batch_status_idx on public.geography_import_rows(batch_id,review_status);
create index if not exists geography_import_rows_state_district_idx on public.geography_import_rows(state_name,district_name);
create table if not exists public.data_quality_issues (
 id uuid primary key default gen_random_uuid(), entity_type text not null check (entity_type in ('business','business_location','business_contact','business_media','category','city','district','article')),
 entity_id uuid not null, issue_code text not null, severity text not null default 'warning' check (severity in ('info','warning','critical')),
 status text not null default 'open' check (status in ('open','in_progress','resolved','dismissed')),
 details jsonb not null default '{}'::jsonb, detected_at timestamptz not null default now(), resolved_at timestamptz,
 resolved_by uuid, resolution_note text, created_at timestamptz not null default now()
);
create index if not exists data_quality_issues_queue_idx on public.data_quality_issues(status,severity,detected_at desc);
create index if not exists data_quality_issues_entity_idx on public.data_quality_issues(entity_type,entity_id);
alter table public.editorial_articles enable row level security;
alter table public.editorial_article_sources enable row level security;
alter table public.ath_media_assets enable row level security;
alter table public.editorial_article_media enable row level security;
alter table public.geography_import_batches enable row level security;
alter table public.geography_import_rows enable row level security;
alter table public.data_quality_issues enable row level security;
drop policy if exists editorial_public_read on public.editorial_articles;
create policy editorial_public_read on public.editorial_articles for select to anon,authenticated using(status='published' and published_at <= now());
drop policy if exists editorial_staff_all on public.editorial_articles;
create policy editorial_staff_all on public.editorial_articles for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
drop policy if exists editorial_sources_staff_all on public.editorial_article_sources;
create policy editorial_sources_staff_all on public.editorial_article_sources for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
drop policy if exists media_public_read on public.ath_media_assets;
create policy media_public_read on public.ath_media_assets for select to anon,authenticated using(approval_status='approved' and rights_status in ('owned','licensed','public_domain','permission_granted'));
drop policy if exists media_staff_all on public.ath_media_assets;
create policy media_staff_all on public.ath_media_assets for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
drop policy if exists article_media_public_read on public.editorial_article_media;
create policy article_media_public_read on public.editorial_article_media for select to anon,authenticated using(
 exists(select 1 from public.editorial_articles a where a.id=article_id and a.status='published' and a.published_at <= now())
 and exists(select 1 from public.ath_media_assets m where m.id=media_asset_id and m.approval_status='approved' and m.rights_status in ('owned','licensed','public_domain','permission_granted'))
);
drop policy if exists article_media_staff_all on public.editorial_article_media;
create policy article_media_staff_all on public.editorial_article_media for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
drop policy if exists geography_batches_staff_all on public.geography_import_batches;
create policy geography_batches_staff_all on public.geography_import_batches for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
drop policy if exists geography_rows_staff_all on public.geography_import_rows;
create policy geography_rows_staff_all on public.geography_import_rows for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
drop policy if exists quality_issues_staff_all on public.data_quality_issues;
create policy quality_issues_staff_all on public.data_quality_issues for all to authenticated using(public.is_ath_staff()) with check(public.is_ath_staff());
grant select on public.editorial_articles,public.editorial_article_media,public.ath_media_assets to anon,authenticated;
grant select,insert,update,delete on public.editorial_articles,public.editorial_article_sources,public.editorial_article_media,public.ath_media_assets,public.geography_import_batches,public.geography_import_rows,public.data_quality_issues to authenticated;
commit;
select table_name from information_schema.tables where table_schema='public' and table_name in ('editorial_articles','editorial_article_sources','ath_media_assets','editorial_article_media','geography_import_batches','geography_import_rows','data_quality_issues') order by table_name;