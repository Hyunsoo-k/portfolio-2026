/* eslint-disable @next/next/no-img-element */

import intro1Img from "@/views/about/assets/intro1.jpg";
import intro2Img from "@/views/about/assets/intro2.jpg";

import styles from "./IntroSection.module.scss";

export const IntroSection = () => {
  return (
    <section data-theme="dark" className={styles.intro_section}>
      <div className={styles.inner}>
        <figure className={styles.figure}>
          <img src={intro1Img.src} alt="" className={styles.main_img} />
          <figcaption className={styles.caption}>Feb.5.2026</figcaption>
        </figure>
        <p className={styles.description}>
          I am currently a second-year student majoring in Computer Science
          at the Korea National Open University.<br /><br />
          I combine computer science knowledge and experience to solve problems, create better products, create meaningful experiences.
        </p>
      </div>
    </section>
  );
};