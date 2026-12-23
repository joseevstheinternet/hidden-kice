const PATHS = {
  cart: "M2 3h3l2.6 12.2h11L21 7H6M9 20h.01M17 20h.01",
  bell: "M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8M10 21h4",
  user: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.5 21c0-4 3-7 7.5-7s7.5 3 7.5 7",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14M16 16l5 5",
  close: "M6 6l12 12M18 6L6 18",
  prev: "M14 7l-5 5 5 5",
  next: "M10 7l5 5-5 5",
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
