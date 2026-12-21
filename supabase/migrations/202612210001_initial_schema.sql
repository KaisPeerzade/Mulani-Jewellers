create extension if not exists "pgcrypto";

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(trim(name)) between 2 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  description text not null default '',
  category_id uuid not null references public.categories(id) on delete restrict,
  availability_status text not null default 'available' check (availability_status in ('available','out_of_stock')),
  is_featured boolean not null default false,
  is_new_arrival boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  image_url text not null,
  storage_path text not null,
  display_order integer not null default 0 check (display_order >= 0),
  created_at timestamptz not null default now(),
  unique(product_id, display_order)
);

create table public.site_settings (
  id boolean primary key default true check (id),
  business_name text not null default 'Mulani Jewellers',
  business_address text not null default 'Kondhwa Khurd, Pune, Maharashtra, India',
  business_description text not null default 'Premium 1-gram gold-coated jewellery for everyday and occasion wear.',
  whatsapp_number text not null default '917972278152',
  instagram_url text not null default '',
  logo_url text,
  updated_at timestamptz not null default now()
);

create table public.administrators (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index products_category_idx on public.products(category_id);
create index products_status_idx on public.products(is_active, availability_status);
create index products_featured_idx on public.products(is_featured, is_new_arrival);
create index products_created_idx on public.products(created_at desc);
create index product_images_product_idx on public.product_images(product_id, display_order);

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;

create trigger categories_updated before update on public.categories for each row execute function public.set_updated_at();
create trigger products_updated before update on public.products for each row execute function public.set_updated_at();
create trigger settings_updated before update on public.site_settings for each row execute function public.set_updated_at();

create or replace function public.is_administrator()
returns boolean language sql stable security definer set search_path = public as
$$ select exists(select 1 from public.administrators where user_id = auth.uid()) $$;

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.site_settings enable row level security;
alter table public.administrators enable row level security;

create policy "Public reads active products" on public.products for select using (is_active);
create policy "Administrators read all products" on public.products for select to authenticated using (public.is_administrator());
create policy "Administrators insert products" on public.products for insert to authenticated with check (public.is_administrator());
create policy "Administrators update products" on public.products for update to authenticated using (public.is_administrator()) with check (public.is_administrator());
create policy "Administrators delete products" on public.products for delete to authenticated using (public.is_administrator());

create policy "Public reads categories" on public.categories for select using (true);
create policy "Administrators manage categories" on public.categories for all to authenticated using (public.is_administrator()) with check (public.is_administrator());

create policy "Public reads product images" on public.product_images for select using (exists(select 1 from public.products p where p.id = product_id and p.is_active));
create policy "Administrators manage images" on public.product_images for all to authenticated using (public.is_administrator()) with check (public.is_administrator());

create policy "Public reads settings" on public.site_settings for select using (true);
create policy "Administrators manage settings" on public.site_settings for all to authenticated using (public.is_administrator()) with check (public.is_administrator());

create policy "Administrators read own authorization" on public.administrators for select to authenticated using (user_id = auth.uid());

insert into public.site_settings (id) values (true) on conflict (id) do nothing;

create or replace function public.reorder_product_images(p_product_id uuid, p_image_ids uuid[])
returns void
language plpgsql
security invoker
set search_path = public
as $$
declare
  position_index integer;
begin
  if not public.is_administrator() then
    raise exception 'administrator access required';
  end if;

  update public.product_images
  set display_order = display_order + 1000
  where product_id = p_product_id;

  for position_index in 1..coalesce(array_length(p_image_ids, 1), 0) loop
    update public.product_images
    set display_order = position_index - 1
    where product_id = p_product_id and id = p_image_ids[position_index];
  end loop;
end;
$$;

revoke all on function public.reorder_product_images(uuid, uuid[]) from public;
grant execute on function public.reorder_product_images(uuid, uuid[]) to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('product-images','product-images',true,8388608,array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public=true, file_size_limit=8388608, allowed_mime_types=array['image/jpeg','image/png','image/webp'];

create policy "Public reads product images" on storage.objects for select using (bucket_id='product-images');
create policy "Administrators upload product images" on storage.objects for insert to authenticated with check (bucket_id='product-images' and public.is_administrator());
create policy "Administrators update product images" on storage.objects for update to authenticated using (bucket_id='product-images' and public.is_administrator()) with check (bucket_id='product-images' and public.is_administrator());
create policy "Administrators delete product images" on storage.objects for delete to authenticated using (bucket_id='product-images' and public.is_administrator());
