import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { NAV_ITEMS } from "@/constants/site";
import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
      <Link href="/" className={styles.logo}>
        <Image src="/images/logo.svg" alt="HIDDEN KICE" width={143} height={18} />
      </Link>

      <nav className={styles.nav} aria-label="주 메뉴">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className={item.active ? styles.active : undefined}
            aria-current={item.active ? "page" : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className={styles.actions}>
        <button type="button" aria-label="장바구니 1개">
          <Icon name="cart" />
          <span className={styles.badge}>1</span>
        </button>
        <button type="button" aria-label="알림 1개">
          <Icon name="bell" />
          <span className={styles.badge}>1</span>
        </button>
        <button type="button" aria-label="내 정보">
          <Icon name="user" />
        </button>
      </div>
      </div>
    </header>
  );
}
