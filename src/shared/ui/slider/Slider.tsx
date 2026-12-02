"use client";

import type { PointerEvent, ReactNode } from "react";
import { useRef } from "react";

import styles from "./Slider.module.scss";

type Props = {
  items: ReactNode[];
};

export const Slider = ({ items }: Props) => {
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
    <div className={styles.slider}>
      <ul
        ref={sliderRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={styles.track}
      >
        {items.map((item, index) => (
          <li key={`slide-item--${index}`} className={styles.track_item}>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
