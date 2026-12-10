-- Read-only preflight. Run before migration 003.
select
  to_regclass('public.businesses') as businesses_table,
  to_regclass('public.categories') as categories_table,
  to_regclass('public.states') as states_table,
  to_regclass('public.districts') as districts_table,
  to_regclass('public.cities') as cities_table,
  to_regclass('public.localities') as localities_table,
  to_regprocedure('public.is_ath_staff()') as staff_policy_helper,
  to_regprocedure('public.set_updated_at()') as updated_at_trigger_helper;

select table_name, column_name, data_type, is_nullable
from information_schema.columns
where table_schema = 'public'
  and table_name in ('businesses','categories','states','districts','cities','localities','admin_memberships')
order by table_name, ordinal_position;

select
  (select count(*) from public.states) as states_and_uts,
  (select count(*) from public.districts) as districts;
