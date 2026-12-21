create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  height text,
  weight text,
  complexion text,
  gender_presentation text,
  top_size text,
  bottom_size text,
  shoe_size text,
  favourite_colours text[] not null default '{}',
  aesthetics text[] not null default '{}',
  full_body_photo_consent boolean not null default false,
  side_profile_photo_consent boolean not null default false,
  onboarding_complete boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);
