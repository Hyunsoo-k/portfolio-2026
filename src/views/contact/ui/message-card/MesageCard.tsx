import { MessageForm } from '@/features/send-message/ui/message-form/MessageForm';

import styles from "./MessageCrad.module.scss";

export const MessageCard = () => {
  return (
    <div className={styles.message_card}>
      <div className={styles.inner}>
        <h4 className={styles.title}>Let&apos;s work together.</h4>
        <MessageForm />
      </div>
    </div>
  );
};