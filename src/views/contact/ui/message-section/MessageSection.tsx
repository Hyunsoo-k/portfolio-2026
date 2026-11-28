import { MessageCard } from '../message-card/MesageCard';

import styles from "./MessageSection.module.scss";

export const MessageSection = () => {
  return (
    <section className={styles.message_section}>
      <MessageCard />
    </section>
  );
};