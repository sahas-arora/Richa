import React, { FC, useRef } from "react";
import AnimatedContent from "./AnimatedContent";
import { SplitText } from "./SplitText";
import { animated } from "@react-spring/web";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/campaigns/introPhotos/DC_*.png",
  { eager: true }
);
const defaultImages = Object.values(imagesMap).map((mod) => mod.default);
const imageArray = [1, 2, 3, 4, 5];

interface ClusterProps {
  images?: string[];
  height?: string;
  width?: string;
  animationDuration?: number;
  lockOffset?: string;
  revealContent?: React.ReactNode;
  heading?: string;
  clusterStyle?: React.CSSProperties;
  imageStyles?: [
    React.CSSProperties,
    React.CSSProperties,
    React.CSSProperties,
    React.CSSProperties,
    React.CSSProperties,
  ];
  headingContainerStyle?: React.CSSProperties;
  revealTop?: string;
  revealBottom?: string;
  revealLeft?: string;
  revealRight?: string;
  revealStyle?: React.CSSProperties;
  headingStyle?: React.CSSProperties;
  headingDelay?: number;
  changeHeadingFont?: boolean;
  headingAnimationSpeed?: number;
}

const Cluster: FC<ClusterProps> = ({
  images = defaultImages,
  height = "100vh",
  width = "90vw",
  // lockOffset = "0px",
  animationDuration = 800,
  revealContent,
  heading,
  imageStyles = [],
  clusterStyle,
  headingStyle,
  revealLeft,
  revealTop,
  revealStyle,
  headingContainerStyle,
  headingDelay = 100,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const locked = false;
  const progress = 0;
  const initHeight = 0;
  // const scrollDirectionRef = useRef("down");
  // const lastScrollY = useRef(window.scrollY);
  // const canLockAgain = useRef(true);

  // const lockOffsetPx = useRef(0);

  // useEffect(() => {
  //   const value = lockOffset;
  //   if (value.endsWith("vh")) {
  //     lockOffsetPx.current = (parseFloat(value) / 100) * window.innerHeight;
  //   } else if (value.endsWith("vw")) {
  //     lockOffsetPx.current = (parseFloat(value) / 100) * window.innerWidth;
  //   } else if (value.endsWith("rem")) {
  //     const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  //     lockOffsetPx.current = parseFloat(value) * rem;
  //   } else {
  //     lockOffsetPx.current = parseFloat(value);
  //   }
  // }, [lockOffset]);

  // const lockScroll = () => {
  //   if (containerRef.current) {
  //     const h = containerRef.current.offsetHeight;
  //     setHeight(h);
  //     document.body.style.overflow = "hidden";
  //     setLocked(true);
  //     canLockAgain.current = false;
  //   }
  // };

  // const unlockScroll = useCallback(() => {
  //   if (containerRef.current) {
  //     document.body.style.overflow = "auto";
  //     setLocked(false);
  //     canLockAgain.current = true;
  //     if (placeholderRef.current) {
  //       const rect = placeholderRef.current.getBoundingClientRect();
  //       if (Math.abs(rect.top) > 5) window.scrollBy(0, rect.top - lockOffsetPx.current);
  //     }
  //   }
  // }, []);

  // useEffect(() => {
  //   const updateDirection = () => {
  //     const y = window.scrollY;
  //     scrollDirectionRef.current = y > lastScrollY.current ? "down" : "up";
  //     lastScrollY.current = y;
  //   };
  //   window.addEventListener("scroll", updateDirection);
  //   return () => window.removeEventListener("scroll", updateDirection);
  // }, []);

  // useEffect(() => {
  //   const onScroll = () => {
  //     if (!containerRef.current) return;
  //     const rect = containerRef.current.getBoundingClientRect();
  //     const dir = scrollDirectionRef.current;

  //     if (!locked) {
  //       if (dir === "down" && rect.top > lockOffsetPx.current + 10) canLockAgain.current = true;
  //       else if (dir === "up" && rect.bottom < window.innerHeight - 10) canLockAgain.current = true;
  //     }
  //     if (locked || !canLockAgain.current) return;

  //     if (
  //       dir === "down" &&
  //       rect.top <= lockOffsetPx.current &&
  //       rect.bottom > 0 &&
  //       progress < animationDuration
  //     ) {
  //       lockScroll();
  //     }

  //     if (
  //       dir === "up" &&
  //       rect.top >= lockOffsetPx.current - 20 &&
  //       rect.top <= lockOffsetPx.current + 50 &&
  //       progress > 0
  //     ) {
  //       lockScroll();
  //     }
  //   };

  //   window.addEventListener("scroll", onScroll);
  //   return () => window.removeEventListener("scroll", onScroll);
  // }, [locked, progress, animationDuration]);

  // useEffect(() => {
  //   const handleWheel = (e: WheelEvent) => {
  //     if (!locked) return;
  //     e.preventDefault();
  //     const dir = e.deltaY > 0 ? "down" : "up";
  //     setProgress((prev) => {
  //       const next = dir === "down"
  //         ? Math.min(prev + 20, animationDuration)
  //         : Math.max(prev - 20, 0);

  //       if ((dir === "down" && next >= animationDuration) || (dir === "up" && next <= 0)) {
  //         unlockScroll();
  //       }
  //       return next;
  //     });
  //   };

  //   if (locked) window.addEventListener("wheel", handleWheel, { passive: false });
  //   return () => window.removeEventListener("wheel", handleWheel);
  // }, [locked, animationDuration, unlockScroll]);

  // const revealSpring = useSpring({
  //   opacity: progress / animationDuration,
  //   transform: `translate3d(0, 0, 0) scale(${Math.min(1, progress / animationDuration + 0.3)})`,
  //   config: { mass: 1, tension: 280, friction: 30 },
  //   immediate: progress < 5 || progress >= animationDuration,
  // });

  // const imageSprings = useSprings(
  //   imageArray.length,
  //   imageArray.map((_, index) => ({
  //     opacity: progress / animationDuration,
  //     transform: `scale(${0.9 + progress / animationDuration * 0.1}) translateY(${index % 2 === 0 ? -progress * 0.05 : progress * 0.05}px)`,
  //     config: { mass: 1, tension: 180, friction: 26, easing: easings.easeOutQuart },
  //   }))
  // );

  // const getElementStyle = (index: number) => {
  //   const t = progress;
  //   const scale = 1 - Math.min(t / animationDuration, 1) * 0.1;
  //   const zShift = Math.min(t / animationDuration, 1) * 50;

  //   switch (index) {
  //     case 1: return { transform: `translate3d(${-t}px, 0, ${zShift}px) scale(${scale})` };
  //     case 2: return { transform: `translate3d(0, ${-t}px, ${zShift}px) scale(${scale})` };
  //     case 3: return { transform: `translate3d(0, ${t}px, ${zShift}px) scale(${scale})` };
  //     case 4: return { transform: `translate3d(${t}px, ${-t}px, ${zShift}px) scale(${scale})` };
  //     case 5: return { transform: `translate3d(${t}px, 0, ${zShift}px) scale(${scale})` };
  //     default: return {};
  //   }
  // };

  return null;


  return (
    <>
      {locked && <div ref={placeholderRef} style={{ height: initHeight }} />}
      <div
        className="cluster"
        ref={containerRef}
        style={{
          ...clusterStyle,
          height,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontSize: "2rem",
          zIndex: 999,
          margin: "0 auto",
        }}
      >
        <div className="cluster--items" style={{ height, width }}>
          {imageArray.map((index) => (
            <div
              className={`cluster--items--img${index}`}
              key={`cluster--items--img${index}`}
              style={{
                // ...getElementStyle(index),
                ...(imageStyles[index - 1] || {}),
                display: progress / animationDuration === 1 ? "none" : "inherit",

              }}
            >
              <AnimatedContent
                distance={0}
                direction="horizontal"
                reverse={false}
                config={{ tension: 60, friction: 20 }}
                initialOpacity={0.2}
                animateOpacity
                scale={0}
                threshold={0.2}
                delay={index * 50}
              >
                <div style={{ width: "100%", height: "10rem", backgroundSize: "contain", backgroundImage: `url(${images[index - 1]})` }} />
              </AnimatedContent>
            </div>
          ))}

          {!locked && heading && (
            <div
              style={{
                ...(headingContainerStyle || {}),
                // display: progress / animationDuration === 1 ? "none" : "block",
              }}
              className="cluster--items--heading--container"
            >
              <SplitText
                delay={headingDelay}
                customStyles={headingStyle}
                text={heading}
                textAlign="center"
                className="cluster--items--heading--container--heading"
              />
            </div>
          )}

          {revealContent && (
            <animated.div
              className="cluster--items--reveal"
              style={{
                ...revealStyle,
                left: revealLeft || "50%",
                top: revealTop || "20%",
                transform: "translate(-50%, -50%)", // just for centering

              }}
            >
              {revealContent}
            </animated.div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cluster;


