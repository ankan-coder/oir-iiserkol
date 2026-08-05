-- Database Schema for Office of International Relations (OIR), IISER Kolkata
-- This file can be run directly in the Supabase SQL Editor.

-- 1. Create Enquiries Table
create table public.enquiries (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  phone text,
  affiliation text not null check (affiliation in ('Student', 'Faculty', 'Visitor')),
  subject text not null,
  message text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 2. Create CMS/Website Content Table (for saving updates dynamically)
create table public.website_content (
  key text primary key,
  data jsonb not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table public.enquiries enable row level security;
alter table public.website_content enable row level security;

-- Create Security Policies

-- Policies for enquiries
create policy "Allow public to insert enquiries"
  on public.enquiries for insert
  with check (true);

create policy "Allow authenticated admin to view enquiries"
  on public.enquiries for select
  using (auth.role() = 'authenticated');

create policy "Allow authenticated admin to delete enquiries"
  on public.enquiries for delete
  using (auth.role() = 'authenticated');

-- Policies for website_content
create policy "Allow public to read website content"
  on public.website_content for select
  using (true);

create policy "Allow authenticated admin to modify website content"
  on public.website_content for all
  using (auth.role() = 'authenticated');

-- Seed initial website data row
-- (Optional - for saving/syncing full content JSON to a single state store if needed)
insert into public.website_content (key, data)
values ('oir_state', '{ "stats": [], "mous": [] }'::jsonb)
on conflict (key) do nothing;
