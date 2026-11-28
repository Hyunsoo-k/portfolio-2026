
"use client";

import type { SubmitEvent } from "react";
import { useState } from "react";
import { PiArrowUpRightThin } from "react-icons/pi";

import styles from "./MessageForm.module.scss";

type FormValue = {
  name: string;
  email: string;
  subject: string;
  service: string;
  message: string;
};

type InputError = {
  name: boolean;
  email: boolean;
  subject: boolean;
  service: boolean;
  message: boolean;
};

export const MessageForm = () => {
  const [inputError, setInputError] = useState<InputError>({
    name: false,
    email: false,
    subject: false,
    service: false,
    message: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);


  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const formValue: FormValue = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      service: String(formData.get("service") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };

    const isValidEmail = (email: string) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    const errors: InputError = {
      name: !formValue.name,
      email: !isValidEmail(formValue.email),
      subject: !formValue.subject,
      service: !formValue.service,
      message: !formValue.message,
    };

    setInputError(errors);

    if (Object.values(errors).some(Boolean)) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/mvkanwoo", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to send message.");
      }

      alert("Your message has been sent successfully!");
      form.reset();

      setInputError({
        name: false,
        email: false,
        subject: false,
        service: false,
        message: false,
      });
    } catch (error) {
      console.error(error);
      alert("Failed to send your message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={styles.message_form}
      noValidate
    >
      <div className={styles.input_field}>
        <label htmlFor="name" className={styles.label}>Name</label>
        <input
          autoComplete="off"
          spellCheck={false}
          id="name"
          name="name"
          className={styles.input}
        />
        {inputError.name && (
          <small className={styles.error_message}>Enter your name</small>
        )}
      </div>

      <div className={styles.input_field}>
        <label htmlFor="email" className={styles.label}>Email</label>
        <input
          type="email"
          autoComplete="off"
          spellCheck={false}
          id="email"
          name="email"
          className={styles.input}
        />
        {inputError.email && (
          <small className={styles.error_message}>Enter a valid email address</small>
        )}
      </div>
      <div className={styles.input_field}>
        <label htmlFor="subject" className={styles.label}>Subject</label>
        <input
          autoComplete="off"
          spellCheck={false}
          id="subject"
          name="subject"
          className={styles.input}
        />
        {inputError.subject && (
          <small className={styles.error_message}>Enter your project&apos;s subject</small>
        )}
      </div>
      <div className={styles.input_field}>
        <label htmlFor="service" className={styles.label}>Service</label>
        <input
          autoComplete="off"
          spellCheck={false}
          id="service"
          name="service"
          className={styles.input}
        />
        {inputError.service && (
          <small className={styles.error_message}>Enter your project&apos;s service</small>
        )}
      </div>
      <div className={styles.textarea_field}>
        <label htmlFor="message" className={styles.label}>Message</label>
        <textarea
          id="message"
          name="message"
          spellCheck={false}
          className={styles.textarea}
        />
        {inputError.message && (
          <small className={styles.error_message}>Enter your message</small>
        )}
      </div>
      <button
        type="submit"
        className={styles.submit_btn}
        disabled={isSubmitting}
      >
        <PiArrowUpRightThin className={styles.arrow_icon} />
      </button>
    </form>
  );
};
