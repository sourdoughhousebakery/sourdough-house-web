begin;

alter table public.catalog_items add column if not exists menu_order integer not null default 0;

create or replace function public.reorder_catalog_items(ordered_ids text[])
returns setof public.catalog_items
language plpgsql
security invoker
set search_path = ''
as $$
begin
  lock table public.catalog_items in share row exclusive mode;

  if ordered_ids is null
    or cardinality(ordered_ids) <> (select count(*) from public.catalog_items)
    or cardinality(ordered_ids) <> (
      select count(distinct items.id)
      from public.catalog_items as items
      where items.id = any(ordered_ids)
    )
  then
    raise exception 'The catalog changed. Refresh the page before saving the order.';
  end if;

  -- Keep ranked items ahead of new items, which receive the default rank of zero.
  update public.catalog_items as items
  set menu_order = positions.ordinality::integer - cardinality(ordered_ids) - 1
  from unnest(ordered_ids) with ordinality as positions(id, ordinality)
  where items.id = positions.id;

  return query
    select items.* from public.catalog_items as items order by items.menu_order;
end;
$$;

revoke execute on function public.reorder_catalog_items(text[]) from public, anon, authenticated;
grant execute on function public.reorder_catalog_items(text[]) to service_role;

commit;
