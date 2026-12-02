import { HeroSection } from '../hero-section/HeroSection';
import { ProjectSection } from '../project-section/ProjectSection';
import { IntroSection } from '../intro-section/IntroSection';
import { AboutSection } from '../about-section/AboutSection';
import { PostSection } from '../post-section/PostSection'

import styles from "./HomePage.module.scss";

export const HomePage = () => {
  return (
    <main className={styles.home_page}>
      <HeroSection />
      <ProjectSection />
      <IntroSection />
      <PostSection />
      <AboutSection />
    </main>
  );
};