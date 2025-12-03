import React from "react";
import styles from "./CarouselImage.module.css";

export function CarouselImage({ src, alt, isStatic = false }) {
  return (
    <div className={styles.imageContainer}>
      <img src={src} alt={alt} className={styles.image} loading="lazy" />
      {isStatic && (
        <div className={`${styles.staticBadge}`}>
          Modo mobile: imagem estática
        </div>
      )}
    </div>
  );
}
