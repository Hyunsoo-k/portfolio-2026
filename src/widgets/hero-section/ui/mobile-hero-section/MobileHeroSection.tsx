import styles from "./MobileHeroSection.module.scss";

type Props = {
  theme?: "light" | "dark";
  title: string[];
  description: string[];
  align: "center" | "start";
};

export const MobileHeroSection = ({
  theme = "light",
  title,
  description,
  align,
}: Props) => {
  return (
    <section
      data-theme={theme}
      className={`
        ${styles.mobile_hero_section}
        ${align === "start" ? styles.align_start : styles.align_center}
      `}
    >
      <div className={styles.text_container}>
        <h1 className={styles.title}>
          <span className={styles.title_line}>{title[0]}</span>
          <span className={styles.title_line}>{title[1]}</span>
        </h1>
        <p className={styles.description}>{description[0]}</p>
        <p className={styles.description}>{description[1]}</p>
      </div>
    </section>
  );
};