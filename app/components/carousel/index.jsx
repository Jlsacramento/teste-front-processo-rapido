"use client";

import { useCarouselAutoplay } from "../../hooks/useCarouselAutoplay";
import { CarouselImage } from "./CarouselImage";
import { CarouselControls } from "./CarouselControls";
import styles from "./Carousel.module.css";

export const Carousel = ({
  images,
  isMobile,
  autoPlay = true,
  interval = 3000,
  className = "",
}) => {  
  const { currentIndex, handleNext, handlePrev, goToSlide } =
    useCarouselAutoplay(images, {
      enabled: autoPlay && !isMobile,
      // enabled: autoPlay && shouldShowCarousel,
      interval,
    });

  if (isMobile) {
    return (
      <div className={`${styles.container} ${className}`}>
        <CarouselImage src={images[0].src} alt={images[0].alt} isStatic />
      </div>
    );
  }

  return (
    <div className={`${styles.container} ${className}`}>
      <CarouselImage
        src={images[currentIndex].src}
        alt={images[currentIndex].alt}
        isStatic={isMobile}
      />

      <CarouselControls
        currentIndex={currentIndex}
        totalSlides={images.length}
        onPrev={handlePrev}
        onNext={handleNext}
        onDotClick={goToSlide}
        showNavButtons={!isMobile}
      />
    </div>
  );
};
