"use client";

import type { PointerEvent } from 'react';
import { useRef } from 'react';

import { POSTS } from '../../constants/posts.constant';

import styles from "./PostsSection.module.scss";
import { PostCard } from '../post-card/PostCard';

export const PostsSection = () => {
  const sliderRef = useRef<HTMLUListElement>(null);

  const dragStateRef = useRef({
    isDragging: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const handlePointerDown = (e: PointerEvent<HTMLUListElement>) => {
    const slider = sliderRef.current;

    if (!slider) {
      return;
    }

    e.preventDefault();

    dragStateRef.current.isDragging = true;
    dragStateRef.current.startX = e.clientX;
    dragStateRef.current.startScrollLeft = slider.scrollLeft;

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const slider = sliderRef.current;

    if (!dragStateRef.current.isDragging || !slider) {
      return;
    }

    const distance = e.clientX - dragStateRef.current.startX;
    slider.scrollLeft = dragStateRef.current.startScrollLeft - distance;
  };

  const handlePointerUp = () => {
    dragStateRef.current.isDragging = false;
  };
  return (
    <section className={styles.posts_section}>
      <h2 className={styles.title}>Posts.</h2>
      <div className={styles.slider}>
        <ul
          ref={sliderRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={styles.track}
        >
          {POSTS.map((post, index) => (
            <li key={`slide-item--${index}`} className={styles.track_item}>
              <PostCard post={post} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};