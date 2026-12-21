/* eslint-disable @next/next/no-img-element */

"use client";

import { usePathname } from 'next/navigation';

import { UnderlineLink } from '@/shared/ui/underline-link/UnderlineLink';

import contactCardImg from "../assets/contact-card.jpg"

import styles from "./ContactCard.module.scss";

export const ContactCard = () => {
  const pathname = usePathname();
  const isContactPage = pathname === "/contact";

  return (
    <div className={
      `${styles.contact_card} ${isContactPage ? styles.contact_page : ""}`}
    >
      <div className={styles.text_grid}>
        <h4 className={styles.title}>
          Get in touch.
        </h4>
        <p className={styles.desc}>
          Let&apos;s start a project together.
        </p>
        <div className={styles.link_wrapper}>
          <UnderlineLink text="Contact." url="/contact" />
        </div>
      </div>
      <img src={contactCardImg.src} alt="" className={styles.img} />
    </div>
  );
};