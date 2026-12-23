import { CATEGORIES } from "../constants";
import styles from "./CategoryFilter.module.css";

export default function CategoryFilter({ value, onChange }) {
  return (
    <div className={styles.filter} role="group" aria-label="교재 분류">
      {CATEGORIES.map((category) => (
        <button
          key={category.value}
          type="button"
          onClick={() => onChange(category.value)}
          aria-pressed={category.value === value}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
}
