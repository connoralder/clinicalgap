-- ClinicalGap MVP schema (Supabase)
-- Paste into Supabase SQL Editor and run.

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- Problems table (pending + approved live together)
create table if not exists public.problems (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  specialty text not null,
  impact text[] null,
  description text not null,
  context text null,
  current_gap text null,
  solution_type text[] null,
  skills_needed text[] null,
  impact_score int not null default 7,
  validated_by int not null default 0,
  collaborators int not null default 0,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  champion_name text null,
  champion_role text null,
  champion_institution text null,
  champion_email text null,
  created_by uuid null references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists problems_status_created_at_idx on public.problems(status, created_at desc);
create index if not exists problems_specialty_idx on public.problems(specialty);

-- Public interest (raise-hand) submissions
create table if not exists public.interest_requests (
  id uuid primary key default gen_random_uuid(),
  problem_id uuid not null references public.problems(id) on delete cascade,
  name text not null,
  email text not null,
  message text null,
  created_at timestamptz not null default now()
);

create index if not exists interest_requests_problem_id_idx on public.interest_requests(problem_id, created_at desc);

-- Row Level Security
alter table public.problems enable row level security;
alter table public.interest_requests enable row level security;

-- Policies: problems
-- 1) Anyone can read approved problems
drop policy if exists "public_read_approved_problems" on public.problems;
create policy "public_read_approved_problems"
  on public.problems
  for select
  using (status = 'approved');

-- 2) Authenticated users can insert pending problems (their own)
drop policy if exists "auth_insert_pending_problems" on public.problems;
create policy "auth_insert_pending_problems"
  on public.problems
  for insert
  to authenticated
  with check (auth.uid() = created_by and status = 'pending');

-- 3) Submitters can read their own problems (including pending/rejected)
drop policy if exists "submitter_read_own_problems" on public.problems;
create policy "submitter_read_own_problems"
  on public.problems
  for select
  to authenticated
  using (auth.uid() = created_by);

-- Note: Updates (approve/reject) are performed by a server route using the service role key.
-- We intentionally do NOT allow public updates via RLS policies.

-- Policies: interest_requests
-- 1) Anyone can insert an interest request (public raise-hand)
drop policy if exists "public_insert_interest_requests" on public.interest_requests;
create policy "public_insert_interest_requests"
  on public.interest_requests
  for insert
  with check (true);

-- 2) Nobody can read interest requests by default (protect emails)
drop policy if exists "no_read_interest_requests" on public.interest_requests;
create policy "no_read_interest_requests"
  on public.interest_requests
  for select
  using (false);

