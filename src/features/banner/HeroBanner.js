import Image from "next/image";
import styles from "./HeroBanner.module.css";

export default function HeroBanner() {
  return (
    <section className={styles.banner}>
      <h1 className="srOnly">히든카이스 교재 스토어</h1>
      <Image
        src="/images/banner.png"
        alt="히든카이스, 모두가 푸는 건 이유가 있습니다"
        fill
        sizes="100vw"
        loading="eager"
        className={styles.image}
      />
      <span className={styles.count}>
        <b>1</b>/5
      </span>
    </section>
  );
}
