# HIDDEN KICE 스토어

히든카이스 교재 목록 페이지. 신입사원 테스트 과제.

https://hidden-kice-five.vercel.app

Next.js, Supabase, CSS Modules, Vercel

## 실행

```
npm install
cp .env.example .env.local
npm run dev
```

`.env.local`에 Supabase URL과 publishable key를 넣음. 테이블과 더미 데이터는 `supabase/schema.sql`을 SQL Editor에서 실행.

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

확장 가능한 폴더 구조로 설계해 교재 관련 코드는 전부 `features/products`에 있고, 장바구니를 만든다면 `features/cart` 방식으로 추가.

## 데이터

교재는 CSR로 브라우저에서 불러옴. `ProductSection` → `useProducts` → `getProducts` 순서로 호출하고, Supabase 조회는 `getProducts`에서만 처리. 검색, 필터, 페이지 이동은 조건만 바꿔 12개씩 조회.

## 메모

- 시안의 패스 상품은 76,000원 → 64,800원인데 할인율이 5%로 표기됨. 계산하면 약 15%지만 시안대로 표시하고 `discount_rate` 컬럼에 따로 저장.
- 배너 슬라이드(1/5), 장바구니, 알림, 스토어 외 메뉴는 화면만 구현.
- 시안이 1440px 기준이라 더 넓은 화면에서는 배너 높이를 490px로 고정하고 배경만 늘림.
