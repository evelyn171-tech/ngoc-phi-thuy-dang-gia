-- Ngoc Phi Thuy Dang Gia -- initial schema
-- Run this once in Supabase Dashboard -> SQL Editor -> New query -> Run.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- updated_at trigger helper
-- ---------------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------------
-- categories
-- ---------------------------------------------------------------------------
create table categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index categories_display_order_idx on categories (display_order);

create trigger categories_set_updated_at
  before update on categories
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- products
-- ---------------------------------------------------------------------------
create table products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories (id) on delete restrict,
  name text not null,
  slug text not null unique,
  material text not null,
  size text,
  price integer check (price is null or price >= 0),
  meaning text,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index products_category_id_idx on products (category_id);
create index products_is_active_idx on products (is_active);
create index products_is_featured_idx on products (is_featured) where is_featured = true;
create index products_display_order_idx on products (display_order);

create trigger products_set_updated_at
  before update on products
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- product_images
-- ---------------------------------------------------------------------------
create table product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references products (id) on delete cascade,
  storage_path text not null,
  alt_text text,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (product_id, display_order)
);

create index product_images_product_id_idx on product_images (product_id);

create trigger product_images_set_updated_at
  before update on product_images
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- settings (key/value, jsonb) -- editable without schema changes
-- ---------------------------------------------------------------------------
create table settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create trigger settings_set_updated_at
  before update on settings
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- Public (anon) can only READ published data. All writes go through the
-- Supabase Dashboard / SQL editor (postgres role) or a service_role key,
-- both of which bypass RLS entirely.
-- ---------------------------------------------------------------------------
alter table categories enable row level security;
alter table products enable row level security;
alter table product_images enable row level security;
alter table settings enable row level security;

create policy "Public read categories"
  on categories for select
  to anon, authenticated
  using (true);

create policy "Public read active products"
  on products for select
  to anon, authenticated
  using (is_active = true);

create policy "Public read images of active products"
  on product_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from products
      where products.id = product_images.product_id
        and products.is_active = true
    )
  );

create policy "Public read settings"
  on settings for select
  to anon, authenticated
  using (true);

-- ---------------------------------------------------------------------------
-- Storage: public read access for the "products" bucket
-- (bucket itself must be created as Public in Dashboard -> Storage)
-- ---------------------------------------------------------------------------
create policy "Public read product images bucket"
  on storage.objects for select
  to anon, authenticated
  using (bucket_id = 'products');
