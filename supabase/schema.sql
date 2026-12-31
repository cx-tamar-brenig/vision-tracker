create table if not exists public.categories (
  id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  color text not null,
  primary key (user_id, id)
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('daily', 'weekly')),
  title text not null,
  category_id text not null,
  day text default 'כל השבוע',
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.user_vision_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  vision_cards jsonb not null default '[]'::jsonb,
  history jsonb not null default '{}'::jsonb,
  reflections jsonb not null default '{"daily":"","weekly":"","monthly":"","yearly":""}'::jsonb,
  last_reset_date date not null default current_date,
  updated_at timestamptz not null default now()
);

alter table public.categories enable row level security;
alter table public.tasks enable row level security;
alter table public.user_vision_state enable row level security;

create policy "categories_owner" on public.categories
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "tasks_owner" on public.tasks
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "vision_state_owner" on public.user_vision_state
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
