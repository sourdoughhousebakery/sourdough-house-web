create table if not exists catalog_items (
  id text primary key,
  name text not null,
  description text not null default '',
  category text not null default 'Bakery',
  image text not null default '',
  price text not null default '',
  note text,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  is_typically_available boolean not null default true,
  show_price boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists catalog_categories (
  name text primary key,
  sort_order integer not null default 0
);

create table if not exists site_content (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists testimonials (
  id text primary key,
  quote text not null,
  name text not null,
  source text not null,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists catalog_items_public_idx
  on catalog_items (is_active, is_featured, sort_order, name);

create index if not exists testimonials_public_idx
  on testimonials (is_active, sort_order, name);

create table if not exists bake_drop_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  email_normalized text not null unique,
  created_at timestamptz not null default now()
);

alter table catalog_items enable row level security;
alter table catalog_categories enable row level security;
alter table site_content enable row level security;
alter table testimonials enable row level security;
alter table bake_drop_subscribers enable row level security;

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
