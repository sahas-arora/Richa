import { useEffect, useRef, useState } from "react";

const Cluster = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hasUnlocked = useRef(false);

  const [isFixed, setIsFixed] = useState(false);
  const [scrollStart, setScrollStart] = useState<number | null>(null);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [spacerHeight, setSpacerHeight] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const animationDistance = 700; // scroll pixels to complete animation

  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current || hasUnlocked.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const topY = rect.top;

      // Lock scroll when element reaches top of viewport
      if (!isFixed && topY <= 0) {
        const scrollY = window.scrollY;

        setIsFixed(true);
        setSpacerHeight(rect.height);
        setScrollStart(scrollY);
        return;
      }

      // While fixed, drive animation and check if complete
      if (isFixed && scrollStart !== null) {
        const scrolled = window.scrollY - scrollStart;
        setScrollProgress(scrolled);

        if (scrolled < 0) {
          setIsFixed(false);
        }

        if (scrolled > 0) {
          const progress = Math.min(scrolled / animationDistance, 1);
          setAnimationProgress(progress);

          if (scrolled >= animationDistance) {
            // Unlock smoothly: reset to relative & preserve visual position
            requestAnimationFrame(() => {
              setIsFixed(false);
              hasUnlocked.current = true;
              setScrollStart(null);

              window.scrollTo({
                top: scrollStart,
                behavior: "instant",
              });
            });
          }
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isFixed, scrollStart]);

  const translationSpeed = animationProgress * 700;

  return (
    <>
      {isFixed && spacerHeight && (
        <div
          style={{ height: spacerHeight, marginTop: scrollProgress + 1 }}
        ></div>
      )}
      <div
        ref={containerRef}
        style={{
          position: isFixed ? "fixed" : "relative",
          top: isFixed ? "0px" : "auto", // Always stick to top when fixed
          width: "100%",
          zIndex: 10,
        }}
      >
        <div className="cluster">
          <div className="cluster--items">
            <div
              className="cluster--items--img1"
              style={{
                transform: `translateX(-${translationSpeed}px)`,
                opacity: `${1 - animationProgress}`,
                filter: `blur(${scrollProgress / 100}px)`,
              }}
            ></div>
            <div
              className="cluster--items--img2"
              style={{
                transform: `translateY(-${translationSpeed}px)`,
                opacity: `${1 - animationProgress}`,
                filter: `blur(${scrollProgress / 100}px)`,
              }}
            ></div>
            <div
              className="cluster--items--img3"
              style={{
                transform: `translateY(${translationSpeed}px)`,
                opacity: `${1 - animationProgress}`,
                filter: `blur(${scrollProgress / 100}px)`,
              }}
            ></div>
            <div
              className="cluster--items--img4"
              style={{
                transform: `translate(${translationSpeed}px, -${translationSpeed}px)`,
                opacity: `${1 - animationProgress}`,
                filter: `blur(${scrollProgress / 100}px)`,
              }}
            ></div>
            <div
              className="cluster--items--img5"
              style={{
                transform: `translateX(${translationSpeed}px)`,
                opacity: `${1 - animationProgress}`,
                filter: `blur(${scrollProgress / 100}px)`,
              }}
            ></div>
            <div
              className="cluster--items--reveal"
              style={{
                transform: `translate(-50%, -50%) scale(${animationProgress})`,
                left: "50%",
                top: "50%",
              }}
            >
              HAAELLLO
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cluster;
