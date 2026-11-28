import { MobileHeroSection } from '@/widgets/hero-section/ui/mobile-hero-section/MobileHeroSection';
import { DesktopHeroSection } from '@/widgets/hero-section/ui/desktop-hero-section/DesktopHeroSection';
import { ProjectSection } from '../project-section/ProjectSection';

import styles from "./ProjectPage.module.scss";

export const ProjectPage = () => {
  return (
    <main className={styles.project_page}>
      <MobileHeroSection
        theme="dark"
        title={["I create joy", "in digital life."]}
        description={["projects born from my passion", "inspired by everyday life"]}
        align="center"
      />
      <DesktopHeroSection
        theme="dark"
        title={["I create joy", "in digital life."]}
        description={["projects born from my passion", "inspired by everyday life"]}
      />
      <ProjectSection />
    </main>
  );
};