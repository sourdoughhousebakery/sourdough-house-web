begin;

create table if not exists public.bake_drop_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  email_normalized text not null,
  created_at timestamptz not null default now(),
  constraint bake_drop_subscribers_email_normalized_key unique (email_normalized)
);

create index if not exists bake_drop_subscribers_created_at_idx
  on public.bake_drop_subscribers (created_at desc);

alter table public.bake_drop_subscribers enable row level security;

revoke all on table public.bake_drop_subscribers from public, anon, authenticated;
grant select, insert on table public.bake_drop_subscribers to service_role;

commit;
