# HIDDEN KICE 스토어

교재 목록을 Supabase에서 불러와 보여 주는 Next.js 앱입니다.

- Next.js (App Router), React, JavaScript, CSS Modules
- Supabase, Vercel

## 실행

1. Supabase SQL Editor에서 `supabase/schema.sql`을 실행합니다.
2. `.env.example`을 복사해 `.env.local`을 만들고 Supabase URL과 키를 넣습니다.
3. `npm install` 후 `npm run dev`를 실행합니다.

## 기능

- 교재 목록 CSR 조회 (로딩, 에러, 빈 결과 처리)
- 제목 검색, 전체/패스/단품 필터, 페이지네이션
- 반응형 레이아웃

## 폴더 구조

```
src/
├─ app/           라우팅과 페이지 조립
├─ components/    여러 기능에서 함께 쓰는 UI (layout, ui)
├─ features/      기능별 코드
│  ├─ banner/
│  └─ products/
│     ├─ api/         Supabase 조회
│     ├─ hooks/       로딩, 에러, 결과 상태 관리
│     └─ components/  교재 화면
├─ hooks/         공용 훅
├─ lib/           Supabase 클라이언트, 포맷 함수
└─ constants/     메뉴, 푸터 문구
```

기능이 늘면 `features/cart`처럼 폴더를 추가합니다. 화면은 훅을, 훅은 `api`를 호출하므로 데이터 출처가 바뀌면 `api`만 수정하면 됩니다.

## 데이터 흐름

`ProductSection`(검색어, 분류, 페이지 상태) → `useProducts` → `getProducts` → Supabase

할인율은 시안에 적힌 값(정가 76,000원, 판매가 64,800원, 5%)을 그대로 보여 주려고 별도 컬럼으로 저장합니다. 계산값(약 15%)과는 다릅니다.

한 번에 12개만 조회합니다. 공개 키로는 읽기만 가능하도록 RLS와 권한을 설정했습니다.
