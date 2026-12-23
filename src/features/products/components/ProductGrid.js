import { PAGE_SIZE } from "../constants";
import ProductCard from "./ProductCard";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({ products, isLoading, error, onRetry }) {
  if (isLoading) {
    return (
      <ul className={styles.grid} aria-busy="true" aria-label="교재를 불러오는 중">
        {Array.from({ length: PAGE_SIZE }, (_, i) => (
          <li key={i} className={styles.skeleton} />
        ))}
      </ul>
    );
  }

  if (error) {
    return (
      <div className={styles.message} role="alert">
        <p>교재를 불러오지 못했습니다.</p>
        <button type="button" onClick={onRetry}>
          다시 시도
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return <p className={styles.message}>조건에 맞는 교재가 없습니다.</p>;
  }

  return (
    <ul className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </ul>
  );
}
