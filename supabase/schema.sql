-- ============================================================================
-- Labour Bottles — TITAN HYDRA E-Commerce Database Schema (PostgreSQL / Supabase)
-- ============================================================================

-- Enable pgcrypto for gen_random_uuid()
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Products Table (100 Water Bottles + 10 Tea Cups)
-- ----------------------------------------------------------------------------
create table if not exists public.products (
  id text primary key,
  name text not null,
  category text not null check (
    category in (
      'Stanley-Style',
      'Home & Everyday',
      'Kids & School',
      'Gym & Travel',
      'Tea Cups'
    )
  ),
  price integer not null check (price >= 0),
  is_tea_cup boolean not null default false,
  bottle_shape text not null check (
    bottle_shape in ('stanley', 'home', 'kids', 'gym', 'teacup')
  ),
  rating numeric(2, 1) not null default 4.8 check (rating >= 0 and rating <= 5),
  reviews_count integer not null default 0 check (reviews_count >= 0),
  badge text,
  description text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_category on public.products (category);
create index if not exists idx_products_price on public.products (price);
create index if not exists idx_products_is_tea_cup on public.products (is_tea_cup);
create index if not exists idx_products_rating on public.products (rating desc);

-- ----------------------------------------------------------------------------
-- 2. Orders Table (Cash on Delivery Checkout + Free Tea Cup Gift)
-- ----------------------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  address text not null,
  items jsonb not null default '[]'::jsonb,
  free_teacup jsonb,
  total_amount integer not null check (total_amount >= 0),
  status text not null default 'pending' check (
    status in ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_created_at on public.orders (created_at desc);
create index if not exists idx_orders_status on public.orders (status);

-- ----------------------------------------------------------------------------
-- 3. Contact Messages Table (Phone: 0000 | Address: XYZ)
-- ----------------------------------------------------------------------------
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_messages_created_at
  on public.contact_messages (created_at desc);

-- ----------------------------------------------------------------------------
-- Table Grants & Row Level Security (RLS) Policies
-- ----------------------------------------------------------------------------
grant usage on schema public to anon, authenticated;
grant select on public.products to anon, authenticated;
grant insert on public.orders to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;

alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.contact_messages enable row level security;

-- Products: publicly readable by all storefront visitors
drop policy if exists "Public read access for products" on public.products;
create policy "Public read access for products"
  on public.products
  for select
  to anon, authenticated
  using (true);

-- Orders: storefront visitors can place new orders (no public read of PII)
drop policy if exists "Public insert access for orders" on public.orders;
create policy "Public insert access for orders"
  on public.orders
  for insert
  to anon, authenticated
  with check (true);

-- Contact messages: storefront visitors can submit contact inquiries
drop policy if exists "Public insert access for contact_messages" on public.contact_messages;
create policy "Public insert access for contact_messages"
  on public.contact_messages
  for insert
  to anon, authenticated
  with check (true);
