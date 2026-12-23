import { COMPANY_INFO, FOOTER_LINKS } from "@/constants/site";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <ul className={styles.links}>
        {FOOTER_LINKS.map((link) => (
          <li key={link.label}>
            <a href={link.href}>{link.label}</a>
          </li>
        ))}
      </ul>
      {COMPANY_INFO.map((line) => (
        <p key={line}>{line}</p>
      ))}
      <p className={styles.copyright}>
        Copyright © 2026 히든카이스. All rights reserved.
      </p>
    </footer>
  );
}
