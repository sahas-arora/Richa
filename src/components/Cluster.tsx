import { FC, useCallback, useEffect, useRef, useState } from "react";
import AnimatedContent from "./AnimatedContent";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/campaigns/introPhotos/DC_*.png",
  { eager: true }
);
const defaultImages = Object.values(imagesMap).map((mod) => mod.default);

interface ClusterProps {
  images?: string[];
  lockOffset?: string; // Now accepts CSS values like "10px", "5rem", "20vh"
  height?: string;
  width?: string;
  revealContent?: React.ReactNode;
  top?: string;
  left?: string;
}

const Cluster: FC<ClusterProps> = ({
  images = defaultImages,
  lockOffset = "0px",
  height = "100vh",
  width = "100vw",
  revealContent,
  top,
  left
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hasUnlocked = useRef(false);
  const scrollYRef = useRef<number>(0);

  const [isFixed, setIsFixed] = useState(false);
  const [scrollStart, setScrollStart] = useState<number | null>(null);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [spacerHeight, setSpacerHeight] = useState<number | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [lockOffsetPx, setLockOffsetPx] = useState<number>(0);

  const [initWidth, setInitWidth] = useState<number>(0);

  const animationDistance = 700;

  const convertToPixels = useCallback((value: string): number => {
    const el = document.createElement("div");
    el.style.position = "absolute";
    el.style.visibility = "hidden";
    el.style.height = value;
    document.body.appendChild(el);
    const pixels = el.getBoundingClientRect().height;
    document.body.removeChild(el);
    return pixels;
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setInitWidth(rect.width);
    }
  }, []);

  useEffect(() => {
    setLockOffsetPx(convertToPixels(lockOffset));
  }, [convertToPixels, lockOffset]);


  useEffect(() => {
    const onScroll = () => {
      if (!containerRef.current || hasUnlocked.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const topY = rect.top;
      const scrollY = window.scrollY;
      const prevScrollY = scrollYRef.current;

      if (!isFixed && topY <= lockOffsetPx) {
        setIsFixed(true);
        setSpacerHeight(rect.height);
        setScrollStart(scrollY);
        scrollYRef.current = scrollY;
        return;
      }

      if (isFixed && scrollStart !== null) {
        const scrolled = scrollY - scrollStart;
        setScrollProgress(scrolled);
        const progress = Math.max(0, Math.min(scrolled / animationDistance, 1));
        setAnimationProgress(progress);

        console.log("isFixed:", isFixed, "scrollProgress:", scrollProgress, "animationProgress:", animationProgress);

        if (scrollY < prevScrollY && scrolled > 0) {
          // Scrolling up after the fixed state was applied
          console.log("Scrolling up - isFixed:", isFixed, "scrollProgress:", scrollProgress, "animationProgress:", animationProgress);
          setIsFixed(false);
          setScrollStart(null);
          setScrollProgress(0);
          setAnimationProgress(0);
          setSpacerHeight(null);
        } else if (scrolled >= animationDistance) {
          requestAnimationFrame(() => {
            setIsFixed(false);
            hasUnlocked.current = true;
            setScrollStart(null);
            setScrollProgress(animationDistance);
            setAnimationProgress(1);
            setSpacerHeight(null);
            window.scrollTo({
              top: scrollStart + animationDistance,
              behavior: "instant",
            });
          });
        }
      }

      scrollYRef.current = scrollY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isFixed, scrollStart, lockOffsetPx, animationDistance, scrollProgress, animationProgress]);

  const translationSpeed = animationProgress * 700;

  const getElementStyle = (index: number) => {
    const baseStyle = {
      transform: "unset",
      backgroundImage: "unset",
    };

    switch (index) {
      case 1:
        return {
          ...baseStyle,
          transform: `translateX(-${translationSpeed}px)`,
        };
      case 2:
        return {
          ...baseStyle,
          transform: `translateY(-${translationSpeed}px)`,
        };
      case 3:
        return {
          ...baseStyle,
          transform: `translateY(${translationSpeed}px)`,
        };
      case 4:
        return {
          ...baseStyle,
          transform: `translate(${translationSpeed}px, -${translationSpeed}px)`,
        };
      case 5:
        return {
          ...baseStyle,
          transform: `translateX(${translationSpeed}px)`,
        };
      default:
        return baseStyle;
    }
  };

  const imageArray = [1, 2, 3, 4, 5];

  console.log("Animarion profess: ", animationProgress);

  return (
    <>
      {isFixed && spacerHeight && (
        <div style={{ height: spacerHeight + animationDistance }} />
      )}
      <div
        ref={containerRef}
        className="cluster"
        style={{
          position: isFixed ? "fixed" : "relative",
          top: isFixed ? `${lockOffsetPx}px` : "0",
          zIndex: 10,
          height,
          width: isFixed ? initWidth : width,
        }}
      >
        <div className="cluster--items" style={{ height, width }}>
          {imageArray.map((index) => (
            <div
              className={`cluster--items--img${index}`}
              key={`cluster--items--img${index}`}
              style={{
                ...getElementStyle(index),
                opacity: `${1 - animationProgress}`,
                filter: `blur(${scrollProgress / 100}px)`,
                visibility: animationProgress === 1 ? "hidden" : "visible",
              }}
            >
              <AnimatedContent
                distance={0}
                direction="horizontal"
                reverse={false}
                config={{ tension: 80, friction: 20 }}
                initialOpacity={0.2}
                animateOpacity
                scale={0}
                threshold={0.2}
                delay={index * 50}
              >
                <img src={images[index - 1]} style={{ width: "100%" }} />
              </AnimatedContent>
            </div>
          ))}
          <div
            className="cluster--items--reveal"
            style={{
              transform: `translate(-50%, -50%) scale(${animationProgress})`,
              left: left ? left : "50%",
              top: top ? top : "50%",
            }}
          >
            {revealContent}
          </div>
        </div>
      </div>
    </>
  );
};

export default Cluster;
