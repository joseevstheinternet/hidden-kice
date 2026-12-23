import { useEffect, useState } from "react";
import { getProducts } from "../api/getProducts";

const INITIAL = { products: [], totalCount: 0, error: null, requestKey: null };

export function useProducts({ page, category, keyword }) {
  const [result, setResult] = useState(INITIAL);
  const [retryCount, setRetryCount] = useState(0);

  // 조건이 바뀌면 key도 바뀐다. 받아 둔 결과의 key와 다르면 아직 로딩 중이다.
  const requestKey = JSON.stringify([page, category, keyword, retryCount]);

  useEffect(() => {
    // 늦게 도착한 이전 요청이 최신 결과를 덮어쓰지 않게 막는다.
    let ignore = false;

    getProducts({ page, category, keyword })
      .then((data) => {
        if (!ignore) setResult({ ...data, error: null, requestKey });
      })
      .catch((error) => {
        console.error(error);
        if (!ignore) setResult({ ...INITIAL, error, requestKey });
      });

    return () => {
      ignore = true;
    };
  }, [page, category, keyword, requestKey]);

  return {
    products: result.products,
    totalCount: result.totalCount,
    error: result.error,
    isLoading: result.requestKey !== requestKey,
    retry: () => setRetryCount((count) => count + 1),
  };
}
