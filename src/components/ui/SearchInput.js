import Icon from "./Icon";
import styles from "./SearchInput.module.css";

export default function SearchInput({ value, onChange, placeholder = "검색" }) {
  return (
    <div className={styles.box}>
      <Icon name="search" size={20} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      <button type="button" onClick={() => onChange("")} aria-label="검색어 지우기">
        <Icon name="close" size={16} />
      </button>
    </div>
  );
}
