import styles from "./DesktopHeroSection.module.scss";

type Props = {
  theme?: "light" | "dark";
  title: string[];
  description: string[];
};

export const DesktopHeroSection = ({ theme = "light", title, description }: Props) => {
  return (
    <section data-theme={theme} className={styles.desktop_hero_section}>
      <h1 className={styles.title}>
        <span className={styles.title_line}>
          <span className={styles.title_span}>{title[0]}</span>
          <span className={styles.description}>{description[0]}</span>
        </span>
        <span className={styles.title_line}>
          <span className={styles.title_span}>{title[1]}</span>
          <span className={styles.description}>{description[1]}</span>
        </span>
      </h1>
    </section>
  );
};