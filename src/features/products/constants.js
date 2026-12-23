export const PAGE_SIZE = 12;

export const CATEGORIES = [
  { value: "all", label: "전체" },
  { value: "pass", label: "패스" },
  { value: "single", label: "단품" },
];

export const CATEGORY_LABEL = Object.fromEntries(
  CATEGORIES.map(({ value, label }) => [value, label]),
);
