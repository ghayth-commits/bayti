create extension if not exists "pgcrypto";

create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

create or replace function generate_slug(input text)
returns text language sql immutable as $$
  select trim(both '-' from
    regexp_replace(lower(coalesce(input, '')), '[^a-z0-9\u0600-\u06FF]+', '-', 'g')
  );
$$;

create table users (
  id uuid primary key default gen_random_uuid(),
  phone text unique not null,
  name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user','admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger trg_users_updated before update on users for each row execute function set_updated_at();
alter table users enable row level security;
create policy "users_self_select" on users for select using (auth.uid() = id);
create policy "users_self_update" on users for update using (auth.uid() = id);

create table otp_codes (
  id uuid primary key default gen_random_uuid(),
  phone text not null,
  code text not null,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  attempts int not null default 0,
  created_at timestamptz not null default now()
);
create index idx_otp_phone_created on otp_codes(phone, created_at desc);
alter table otp_codes enable row level security;

create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_ar text not null,
  name_en text,
  icon text,
  sort_order int not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table categories enable row level security;
create policy "categories_public_read" on categories for select using (is_active = true);

create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  name text unique not null check (name in ('free','pro','premium')),
  price_yer int not null default 0,
  features jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
alter table subscriptions enable row level security;
create policy "subscriptions_public_read" on subscriptions for select using (true);

create table stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references users(id) on delete cascade,
  name text not null,
  slug text unique not null,
  description text,
  cover_url text,
  avatar_url text,
  whatsapp_number text not null,
  category_id uuid references categories(id) on delete set null,
  status text not null default 'pending' check (status in ('pending','published','rejected','suspended')),
  is_verified boolean not null default false,
  is_new boolean not null default true,
  subscription_id uuid references subscriptions(id) on delete set null,
  subscription_expires_at timestamptz,
  views_count int not null default 0,
  clicks_count int not null default 0,
  rating_avg numeric(3,2) not null default 0,
  rating_count int not null default 0,
  rejection_reason text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_stores_status on stores(status);
create index idx_stores_category on stores(category_id);
create index idx_stores_owner on stores(owner_id);
create trigger trg_stores_updated before update on stores for each row execute function set_updated_at();
alter table stores enable row level security;
create policy "stores_owner_all" on stores for all using (auth.uid() = owner_id);

create table products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  name text not null,
  description text,
  price_yer int not null default 0,
  image_url text,
  category_id uuid references categories(id) on delete set null,
  is_active boolean not null default true,
  views_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index idx_products_store on products(store_id);
create index idx_products_active on products(is_active) where is_active = true;
create trigger trg_products_updated before update on products for each row execute function set_updated_at();
alter table products enable row level security;
create policy "products_owner_all" on products for all using (
  exists (select 1 from stores s where s.id = products.store_id and s.owner_id = auth.uid())
);

create table reviews (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  user_id uuid not null references users(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);
create unique index uq_reviews_store_user_product on reviews (store_id, user_id, coalesce(product_id, '00000000-0000-0000-0000-000000000000'::uuid));
alter table reviews enable row level security;
create policy "reviews_public_read" on reviews for select using (true);
create policy "reviews_auth_insert" on reviews for insert with check (auth.uid() = user_id);
create policy "reviews_owner_delete" on reviews for delete using (auth.uid() = user_id);

create or replace function refresh_store_rating()
returns trigger language plpgsql as $$
declare
  sid uuid;
  cnt int;
  avg numeric;
begin
  sid := coalesce(new.store_id, old.store_id);
  select count(*), coalesce(avg(rating),0) into cnt, avg from reviews where store_id = sid;
  update stores
    set rating_count = cnt, rating_avg = round(avg, 2),
        is_verified = (cnt >= 5 and avg >= 4)
    where id = sid;
  return coalesce(new, old);
end $$;
create trigger trg_reviews_refresh after insert or update or delete on reviews
  for each row execute function refresh_store_rating();

create table reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null references users(id) on delete cascade,
  store_id uuid references stores(id) on delete cascade,
  product_id uuid references products(id) on delete cascade,
  reason text not null,
  details text,
  status text not null default 'open' check (status in ('open','resolved','dismissed')),
  resolved_by uuid references users(id) on delete set null,
  resolved_at timestamptz,
  created_at timestamptz not null default now()
);
alter table reports enable row level security;
create policy "reports_auth_insert" on reports for insert with check (auth.uid() = reporter_id);
create policy "reports_admin_read" on reports for select using (
  exists (select 1 from users u where u.id = auth.uid() and u.role = 'admin')
);

create table banners (
  id uuid primary key default gen_random_uuid(),
  store_id uuid references stores(id) on delete cascade,
  image_url text not null,
  link_url text,
  position int not null default 0,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);
alter table banners enable row level security;
create policy "banners_public_read" on banners for select using (is_active = true);

create table contact_clicks (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  product_id uuid references products(id) on delete set null,
  user_id uuid references users(id) on delete set null,
  ip_hash text,
  user_agent text,
  clicked_at timestamptz not null default now()
);
create index idx_clicks_store on contact_clicks(store_id, clicked_at desc);
alter table contact_clicks enable row level security;

create table store_views (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references stores(id) on delete cascade,
  ip_hash text,
  viewed_at timestamptz not null default now()
);
alter table store_views enable row level security;

create or replace view stores_public with (security_invoker = true) as
select id, owner_id, name, slug, description, cover_url, avatar_url,
  category_id, status, is_verified, is_new, subscription_id,
  subscription_expires_at, views_count, clicks_count, rating_avg,
  rating_count, rejection_reason, created_at, updated_at
from stores
where status = 'published';
grant select on stores_public to anon, authenticated;