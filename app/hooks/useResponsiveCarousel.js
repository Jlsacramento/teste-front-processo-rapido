import { useMemo } from "react";
import { useWindowSize } from "./useWindowSize";

export const useResponsiveCarousel = () => {
  const { width } = useWindowSize();

  const isMobile = useMemo(() => {
    return width < 768;
  }, [width]);

  return {
    width,
    isMobile,
  };
};
