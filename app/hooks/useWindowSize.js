import { useState, useEffect } from "react";

export const useWindowSize = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: 1024,
  });

  useEffect(() => {
    setIsMounted(true);

    if (typeof window === "undefined") return;

    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
      });
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);
  // console.log('windowSize: ', windowSize);
  
  return {
    width: isMounted ? windowSize.width : 1024,
  };
};
