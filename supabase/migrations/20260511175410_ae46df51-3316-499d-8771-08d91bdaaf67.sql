-- Families table: one row per registered user (account)
create table public.families (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  family_name text not null,
  regional text not null,
  points integer not null default 0,
  streak integer not null default 0,
  level integer not null default 1,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.family_members (
  id uuid primary key default gen_random_uuid(),
  family_id uuid not null references public.families(id) on delete cascade,
  name text not null,
  role text not null,
  emoji text not null default '👤',
  level integer not null default 1,
  created_at timestamptz not null default now()
);

create index family_members_family_id_idx on public.family_members(family_id);

alter table public.families enable row level security;
alter table public.family_members enable row level security;

-- Families RLS: a user can only manage their own family row
create policy "Users can view own family"
  on public.families for select
  to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert own family"
  on public.families for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update own family"
  on public.families for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete own family"
  on public.families for delete
  to authenticated
  using (auth.uid() = user_id);

-- Family members RLS: scoped via owning family
create policy "Users can view own family members"
  on public.family_members for select
  to authenticated
  using (exists (select 1 from public.families f where f.id = family_id and f.user_id = auth.uid()));

create policy "Users can insert own family members"
  on public.family_members for insert
  to authenticated
  with check (exists (select 1 from public.families f where f.id = family_id and f.user_id = auth.uid()));

create policy "Users can update own family members"
  on public.family_members for update
  to authenticated
  using (exists (select 1 from public.families f where f.id = family_id and f.user_id = auth.uid()))
  with check (exists (select 1 from public.families f where f.id = family_id and f.user_id = auth.uid()));

create policy "Users can delete own family members"
  on public.family_members for delete
  to authenticated
  using (exists (select 1 from public.families f where f.id = family_id and f.user_id = auth.uid()));

-- updated_at trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger families_set_updated_at
  before update on public.families
  for each row execute function public.set_updated_at();
