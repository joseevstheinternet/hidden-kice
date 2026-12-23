# HIDDEN KICE 스토어

히든카이스 교재 목록 페이지. 신입사원 테스트 과제로 만들었다.

https://hidden-kice-five.vercel.app

Next.js, Supabase, CSS Modules, Vercel

## 실행

```
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`에 Supabase URL과 publishable key를 넣는다. 테이블과 더미 데이터는 `supabase/schema.sql`을 SQL Editor에서 돌리면 생긴다.

## 폴더

```
src/
  app/         페이지
  components/  헤더, 푸터, 검색창, 페이지네이션
  features/    기능별 코드 (banner, products)
  hooks/       공용 훅
  lib/         Supabase 클라이언트, 가격 포맷
  constants/   메뉴, 푸터 문구
```

교재 관련 코드는 전부 `features/products`에 있다. 장바구니를 만든다면 `features/cart`를 추가하면 된다.

교재는 브라우저에서 불러온다(CSR). `ProductSection` → `useProducts` → `getProducts` 순서로 호출하고, Supabase를 직접 부르는 곳은 `getProducts` 하나뿐이다. 검색, 필터, 페이지 이동도 여기서 조건만 바꿔 12개씩 가져온다.

## 메모

- 시안의 패스 상품은 76,000원 → 64,800원인데 할인율이 5%로 적혀 있다. 계산하면 15% 정도지만 일단 시안대로 두고 `discount_rate` 컬럼에 따로 저장했다.
- 배너 슬라이드(1/5), 장바구니, 알림, 스토어 외 메뉴는 화면만 있고 동작하지 않는다.
- 시안이 1440px이라 그보다 넓은 화면에서는 배너 높이를 490px로 고정하고 배경만 늘렸다.
