/* eslint-disable @next/next/no-img-element */

import intro1Img from "../../assets/intro1.jpg";
import intro2Img from "../../assets/intro2.jpg";
import intro3Img from "../../assets/intro3.png";

import styles from "./IntroSection.module.scss";

export const IntroSection = () => {
  return (
    <section className={styles.intro_section}>
      <div className={styles.inner_top}>
        <div className={styles.container}>
          <div className={styles.top_left}>
            <h2 className={styles.title}>
              Helping brands to stand out<br />
              and glow much brighter <br />
              in the digital era.<br />
            </h2>
            <p className={styles.text}>
              Shaping thoughtful digital products<br />
              through solid code and fine detail.
            </p>
          </div>
          <div className={styles.bottom_right}>
            <p className={styles.text}>
              I combine creative thinking, thoughtful design,
              and modern technology to create digital experiences.
              My goal is to bring ideas to life, connect brands with
              people, and leave a lasting impression.
            </p>
            <img src={intro1Img.src} alt="" className={styles.img} />
          </div>
        </div>
      </div>
      <div className={styles.inner_bottom}>
        <div className={styles.container}>
          <div className={styles.top_left}>
            <img src={intro2Img.src} alt="" className={styles.img} />
          </div>
          <div className={styles.bottom_right}>
            <span className={styles.eyebrow}>
              modern creative developer.
            </span>
            <p className={styles.text}>
              I believe great experiences come from curiosity,
              attention to detail, and continuous exploration.
              I approach every project with an open mind,
              turning challenges into opportunities to create something meaningful.
            </p>
            <img src={intro3Img.src} alt="" className={styles.img} />
          </div>
        </div>
      </div>
    </section>
  );
};