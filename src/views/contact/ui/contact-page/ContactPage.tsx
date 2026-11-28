import { MobileHeroSection } from '@/widgets/hero-section/ui/mobile-hero-section/MobileHeroSection';
import { DesktopHeroSection } from '@/widgets/hero-section/ui/desktop-hero-section/DesktopHeroSection';
import { MessageSection } from '../message-section/MessageSection';

import styles from "./ContactPage.module.scss";

export const ContactPage = () => {
  return (
    <main className={styles.contact_page}>
      <MobileHeroSection
        title={["Have you any", "great idea?"]}
        description={[
          "Have an idea, a vision, or a challenge in mind? I'm always open to exploring new possibilities and discussing creative opportunities.",
          "Whether it's a unique concept or a meaningful collaboration, let's bring ideas to life and create something thoughtful, impactful, and lasting together."
        ]}
        align="start"
      />
      <DesktopHeroSection
        title={["Have you any", "great idea?"]}
        description={[
          "Have an idea, a vision, or a challenge in mind? I'm always open to exploring new possibilities and discussing creative opportunities.",
          "Whether it's a unique concept or a meaningful collaboration, let's bring ideas to life and create something thoughtful, impactful, and lasting together."
        ]}
      />
      <MessageSection />
    </main>
  );
};