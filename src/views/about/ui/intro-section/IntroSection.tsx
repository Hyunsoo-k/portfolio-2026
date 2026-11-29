/* eslint-disable @next/next/no-img-element */

import introImg from "@/views/about/assets/intro.jpg";

import styles from "./IntroSection.module.scss";

export const IntroSection = () => {
  return (
    <section data-theme="dark" className={styles.intro_section}>
      <div className={styles.inner}>
        <p className={styles.description}>
          I&apos;m a curious developer exploring ideas beyond boundaries, combining creativity and computer science to solve problems and create meaningful experiences.
        </p>
        <img src={introImg.src} alt="" className={styles.img} />
        <span className={styles.caption}>Feb.5.2026</span>
      </div>
    </section>
  );
};