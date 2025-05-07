import { FC, useEffect, useRef, useState } from "react";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/campaigns/introPhotos/DC_*.png",
  { eager: true }
);
const defaultImages = Object.values(imagesMap).map((mod) => mod.default);

interface ClusterProps {
  images?: string[];
}

const Cluster: FC<ClusterProps> = ({ images = defaultImages }) => {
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

  const getElementStyle = (index: number) => {
    let style = {
      transform: "unset",
      backgroundImage: "unset",
    };

    switch (index) {
      case 1:
        return {
          ...style,
          transform: `translateX(-${translationSpeed}px)`,
          backgroundImage: `url(${images[index - 1]})`,
        };
      case 2:
        return {
          ...style,
          transform: `translateY(-${translationSpeed}px)`,
          backgroundImage: `url(${images[index - 1]})`,
        };
      case 3:
        return {
          ...style,
          transform: `translateY(${translationSpeed}px)`,
          backgroundImage: `url(${images[index - 1]})`,
        };
      case 4:
        return {
          ...style,
          transform: `translate(${translationSpeed}px, -${translationSpeed}px)`,
          backgroundImage: `url(${images[index - 1]})`,
        };
      case 5:
        return {
          ...style,
          transform: `translateX(${translationSpeed}px)`,
          backgroundImage: `url(${images[index - 1]})`,
        };
    }
  };

  const imageArray = [1, 2, 3, 4, 5];

  return (
    <>
      {isFixed && spacerHeight && (
        <div
          // style={{ height: spacerHeight, marginTop: scrollProgress + 1 }}
          style={{ height: spacerHeight + animationDistance }}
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
            {imageArray.map((index) => (
              <div
                key={`cluster--items--img${index}`}
                className={`cluster--items--img${index}`}
                style={{
                  ...getElementStyle(index),
                  opacity: `${1 - animationProgress}`,
                  filter: `blur(${scrollProgress / 100}px)`,
                }}
              />
            ))}
            {/* <div
              className="cluster--items--reveal"
              style={{
                transform: `translate(-50%, -50%) scale(${animationProgress})`,
                left: "50%",
                top: "50%",
              }}
            >
              HAAELLLO
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default Cluster;
