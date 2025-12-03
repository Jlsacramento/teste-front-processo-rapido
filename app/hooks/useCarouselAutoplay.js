import { useState, useEffect, useCallback } from "react";

export const useCarouselAutoplay = (
  images,
  { enabled = true, interval = 3000 }
) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(enabled);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToSlide = useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  // Autoplay logic
  useEffect(() => {
    if (!autoPlay || images.length <= 1) return;

    const intervalId = setInterval(handleNext, interval);
    return () => clearInterval(intervalId);
  }, [autoPlay, handleNext, interval, images.length]);

  return {
    currentIndex,
    autoPlay,
    setAutoPlay,
    handleNext,
    handlePrev,
    goToSlide,
  };
};
