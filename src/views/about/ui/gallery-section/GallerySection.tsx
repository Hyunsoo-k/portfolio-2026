/* eslint-disable @next/next/no-img-element */

"use client";

import type { PointerEvent } from 'react';
import { useRef } from "react";

import galleryImg1 from "@/views/about/assets/gallery1.jpg";
import galleryImg2 from "@/views/about/assets/gallery2.png";
import galleryImg3 from "@/views/about/assets/gallery3.jpg";
import galleryImg4 from "@/views/about/assets/gallery4.png";
import galleryImg5 from "@/views/about/assets/gallery5.png";

import styles from "./GallerySection.module.scss";

const IMAGES = [
  galleryImg1,
  galleryImg2,
  galleryImg3,
  galleryImg4,
  galleryImg5,
];

export const GallerySection = () => {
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
    <section className={styles.gallery_section}>
      <h2 className={styles.title}>Gallery.</h2>
        <ul
          ref={sliderRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={styles.slider}
        >
          {IMAGES.map((img, index) => (
            <li key={`gallery-img-${index}`} className={styles.slider_item}>
              <img
                src={img.src}
                alt=""
                draggable={false}
                className={styles.img}
              />
            </li>
          ))}
        </ul>
    </section>
  );
};
