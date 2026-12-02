import { MobileHeroSection } from '@/widgets/hero-section/ui/mobile-hero-section/MobileHeroSection';
import { DesktopHeroSection } from '@/widgets/hero-section/ui/desktop-hero-section/DesktopHeroSection';
import { IntroSection } from '../intro-section/IntroSection';
import { GallerySection } from '../gallery-section/GallerySection';
import { DomainsSection } from '../domains-section/DomainsSection';

import styles from "./AboutPage.module.scss";

export const AboutPage = () => {
  return (
    <main className={styles.about_page}>
      <MobileHeroSection
        title={["Want to know", "who am i."]}
        description={[
          "I am a frontend developer who enjoys exploring how things work and turning ideas into meaningful digital experiences. With a foundation in computer science, I approach development with curiosity, structure, and attention to detail.",
          "I believe great websites are built through more than just writing code. They require thoughtful design, logical problem-solving, and a deep understanding of the details that shape how people interact with digital products."
        ]}
        align="start"
      />
      <DesktopHeroSection
        title={["Want to know", "who am i."]}
        description={[
          "I am a frontend developer who enjoys exploring how things work and turning ideas into meaningful digital experiences. With a foundation in computer science, I approach development with curiosity, structure, and attention to detail.",
          "I believe great websites are built through more than just writing code. They require thoughtful design, logical problem-solving, and a deep understanding of the details that shape how people interact with digital products."
        ]}
      />
      <IntroSection />
      <GallerySection />
      <DomainsSection />
    </main>
  );
};