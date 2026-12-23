import Image from "next/image";
import styles from "./HeroBanner.module.css";

export default function HeroBanner() {
  return (
    <section className={styles.banner}>
      <h1 className="srOnly">히든카이스 교재 스토어</h1>
      <Image
        src="/images/hero-banner-2x.jpg"
        alt="히든카이스, 모두가 푸는 건 이유가 있습니다. 상위권이 선택한 문제집, 결과로 증명된 실전 대비서"
        fill
        sizes="(max-width: 1440px) 178vw, 2560px"
        quality={90}
        loading="eager"
        className={styles.image}
      />
      <span className={styles.count}>
        <b>1</b>/5
      </span>
    </section>
  );
}
