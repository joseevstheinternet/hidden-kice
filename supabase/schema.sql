-- Supabase SQL Editor에 전체를 붙여넣고 한 번 실행한다.
-- 다시 실행하면 products 테이블을 지우고 더미 데이터로 새로 만든다.

drop table if exists public.products;

create table public.products (
  id bigint generated always as identity primary key,
  title text not null,
  category text not null check (category in ('pass', 'single')),
  price integer not null check (price >= 0),
  original_price integer check (original_price >= price),
  discount_rate integer not null default 0 check (discount_rate between 0 and 100),
  image_url text not null,
  created_at timestamptz not null default now()
);

-- 브라우저에 공개되는 키로는 읽기만 가능하게 한다.
alter table public.products enable row level security;

create policy "products are publicly readable"
  on public.products for select
  to anon, authenticated
  using (true);

revoke all on public.products from anon, authenticated;
grant select on public.products to anon, authenticated;

-- 더미 데이터 36개 (12개씩 3페이지)
insert into public.products (title, category, price, original_price, discount_rate, image_url)
select
  '2026 Hidden Kice 시즌' || (7 - (n - 1) / 12),
  case when is_single then 'single' else 'pass' end,
  case when is_single then 40000 else 64800 end,
  case when is_single then null else 76000 end,
  case when is_single then 0 else 5 end,
  case when has_book_cover then '/images/product-single.png' else '/images/product-pass.png' end
from (
  select
    n,
    (n - 1) % 12 + 1 in (1, 7, 9) as is_single,
    (n - 1) % 12 + 1 in (1, 4, 5, 7, 9, 12) as has_book_cover
  from generate_series(1, 36) as n
) as dummy
order by n;
