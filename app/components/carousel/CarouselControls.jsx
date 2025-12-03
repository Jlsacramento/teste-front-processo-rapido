import styles from "./Carousel.module.css";

export const CarouselControls = ({
  currentIndex,
  totalSlides,
  onPrev,
  onNext,
  onDotClick,
  showNavButtons = true,
}) => {
  return (
    <>
      {showNavButtons && (
        <>
          <button
            className={styles.navButton}
            style={{ left: "10px" }}
            onClick={onPrev}
          >
            ‹
          </button>
          <button
            className={styles.navButton}
            style={{ right: "10px" }}
            onClick={onNext}
          >
            ›
          </button>
        </>
      )}

      <div className={styles.dotsRow}>
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            className={styles.dot}
            data-active={idx === currentIndex}
            onClick={() => onDotClick(idx)}
            aria-label={`Ir para slide ${idx + 1}`}
          />
        ))}
      </div>
    </>
  );
};
