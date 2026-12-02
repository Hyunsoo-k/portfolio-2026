"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BsGithub } from "react-icons/bs";
import { ImBlogger2 } from "react-icons/im";

import { ContactCard } from '@/widgets/footer/ui/contact-card/ContactCard';

import { MENU_LINKS } from '@/shared/constants/menu-links';
import { LocalClock } from '@/shared/ui/local-clock/LocalClock';

import styles from "./Footer.module.scss";

export const Footer = () => {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <footer className={`${styles.footer} ${isContactPage ? styles.contact_page : ""}`}>
      <div className={styles.muted_bg} />
      <div data-theme="dark" className={styles.dark_bg} />
      <ContactCard />
      <div className={styles.inner}>
        <div className={styles.top}>
          <h3 className={styles.top_title}>Let&apos;s work together.</h3>
          <div className={styles.container}>
            <h5 className={styles.container_title}>Navigation</h5>
            <ul className={styles.menu_list}>
              {MENU_LINKS.map((menu) => (
                <li key={menu.menu} className={styles.menu_item}>
                  <Link href={menu.url} className={styles.menu}>{menu.menu}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.bottom}>
          <div className={styles.container}>
            <h5 className={styles.container_title}>Local time</h5>
            <LocalClock />
          </div>
          <div className={styles.container}>
            <h5 className={styles.container_title}>Links</h5>
            <ul className={styles.external_link_list}>
              <li className={styles.item}>
                <Link
                  href="https://github.com/Hyunsoo-k"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <BsGithub className={styles.icon} />
                </Link>
              </li>
              <li className={styles.item}>
                <Link
                  href="https://dog-foot.tistory.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ImBlogger2 className={styles.icon} />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};