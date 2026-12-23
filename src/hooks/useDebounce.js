import { useEffect, useState } from "react";

// 값이 delay(ms) 동안 바뀌지 않으면 그때 최신 값을 돌려준다.
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
