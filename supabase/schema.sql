create extension if not exists "pgcrypto";

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  amount numeric not null check (amount > 0),
  category text not null,
  date date not null,
  created_at timestamp with time zone not null default timezone('utc'::text, now())
);

alter table public.expenses enable row level security;

create policy "Users can view their own expenses"
on public.expenses
for select
using (auth.uid() = user_id);

create policy "Users can insert their own expenses"
on public.expenses
for insert
with check (auth.uid() = user_id);

create policy "Users can delete their own expenses"
on public.expenses
for delete
using (auth.uid() = user_id);
