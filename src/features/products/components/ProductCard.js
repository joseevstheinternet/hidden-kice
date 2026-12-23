import Image from "next/image";
import { formatPrice } from "@/lib/format";
import { CATEGORY_LABEL } from "../constants";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product }) {
  const {
    title,
    category,
    price,
    original_price: originalPrice,
    discount_rate: discountRate,
  } = product;

  return (
    <li className={styles.card}>
      <div className={styles.thumbnail}>
        <Image
          src={product.image_url}
          alt={title}
          fill
          quality={90}
          sizes="(max-width: 640px) 50vw, 250px"
          className={styles.image}
        />
      </div>
      <p className={styles.category}>{CATEGORY_LABEL[category]}</p>
      <h3 className={styles.title}>{title}</h3>
      {originalPrice && (
        <p className={styles.originalPrice}>
          <span className="srOnly">정가 </span>
          <del>{formatPrice(originalPrice)}</del>
        </p>
      )}
      <p className={styles.price}>
        {discountRate > 0 && <span>{discountRate}%</span>}
        {formatPrice(price)}
      </p>
    </li>
  );
}
