// import React, { FC, useCallback, useEffect, useRef, useState } from "react";
// import AnimatedContent from "./AnimatedContent";
// import { SplitText } from "./SplitText";
// import { useSpring, animated } from "@react-spring/web";

// const imagesMap: Record<string, { default: string }> = import.meta.glob(
//   "../assets/images/campaigns/introPhotos/DC_*.png",
//   { eager: true }
// );
// const defaultImages = Object.values(imagesMap).map((mod) => mod.default);
// const imageArray = [1, 2, 3, 4, 5];

// interface ClusterProps {
//   images?: string[];
//   height?: string;
//   width?: string;
//   animationDuration?: number;
//   lockOffset?: string;
//   revealContent?: React.ReactNode;
//   heading?: string;
//   clusterStyle?: React.CSSProperties;
//   imageStyles?: [
//     React.CSSProperties,
//     React.CSSProperties,
//     React.CSSProperties,
//     React.CSSProperties,
//     React.CSSProperties,
//   ];
//   headingContainerStyle?: React.CSSProperties;
//   revealTop?: string;
//   revealBottom?: string;
//   revealLeft?: string;
//   revealRight?: string;
//   revealStyle?: React.CSSProperties;
//   headingStyle?: React.CSSProperties;
//   headingDelay?: number;
//   changeHeadingFont?: boolean;
//   headingAnimationSpeed?: number;
// }

// const Cluster: FC<ClusterProps> = ({
//   images = defaultImages,
//   height = "100vh",
//   width = "90vw",
//   lockOffset = "0px",
//   animationDuration = 800,
//   revealContent,
//   heading,
//   imageStyles = [],
//   clusterStyle,
//   headingStyle,
//   revealBottom,
//   revealLeft,
//   revealRight,
//   revealTop,
//   revealStyle,
//   headingContainerStyle,
//   headingDelay = 100,
//   changeHeadingFont,
//   headingAnimationSpeed,
// }) => {
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const placeholderRef = useRef<HTMLDivElement | null>(null);
//   const [locked, setLocked] = useState(false);
//   const [progress, setProgress] = useState(0);
//   const [initHeight, setHeight] = useState(0);
//   const scrollDirectionRef = useRef("down");
//   const lastScrollY = useRef(window.scrollY);
//   const canLockAgain = useRef(true);

//   const parseOffset = (offset: string): number => {
//     if (offset.endsWith("vh")) return (parseFloat(offset) / 100) * window.innerHeight;
//     if (offset.endsWith("vw")) return (parseFloat(offset) / 100) * window.innerWidth;
//     if (offset.endsWith("rem")) {
//       const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
//       return parseFloat(offset) * rem;
//     }
//     if (offset.endsWith("px")) return parseFloat(offset);
//     return 0;
//   };

//   const lockOffsetPx = parseOffset(lockOffset);

//   const lockScroll = () => {
//     if (containerRef.current) {
//       const h = containerRef.current.offsetHeight;
//       setHeight(h);
//       document.body.style.overflow = "hidden";
//       setLocked(true);
//       canLockAgain.current = false;
//     }
//   };

//   const unlockScroll = useCallback(() => {
//     if (containerRef.current) {
//       document.body.style.overflow = "auto";
//       containerRef.current.style.right = "0px";
//       containerRef.current.style.width = "100%";
//       setLocked(false);
//       canLockAgain.current = true;
//       if (placeholderRef.current) {
//         const rect = placeholderRef.current.getBoundingClientRect();
//         if (Math.abs(rect.top) > 5) window.scrollBy(0, rect.top - lockOffsetPx);
//       }
//     }
//   }, [lockOffsetPx]);

//   useEffect(() => {
//     const updateDirection = () => {
//       const y = window.scrollY;
//       scrollDirectionRef.current = y > lastScrollY.current ? "down" : "up";
//       lastScrollY.current = y;
//     };
//     window.addEventListener("scroll", updateDirection);
//     return () => window.removeEventListener("scroll", updateDirection);
//   }, []);

//   useEffect(() => {
//     const onScroll = () => {
//       if (!containerRef.current) return;
//       const rect = containerRef.current.getBoundingClientRect();
//       const dir = scrollDirectionRef.current;

//       if (!locked) {
//         if (dir === "down" && rect.top > lockOffsetPx + 10) canLockAgain.current = true;
//         else if (dir === "up" && rect.bottom < window.innerHeight - 10) canLockAgain.current = true;
//       }
//       if (locked || !canLockAgain.current) return;

//       if (dir === "down" && rect.top <= lockOffsetPx && rect.bottom > 0 && progress < animationDuration)
//         lockScroll();

//       if (dir === "up" && rect.top >= lockOffsetPx - 20 && rect.top <= lockOffsetPx + 50 && progress > 0)
//         lockScroll();
//     };

//     window.addEventListener("scroll", onScroll);
//     return () => window.removeEventListener("scroll", onScroll);
//   }, [locked, progress, lockOffsetPx, animationDuration]);

//   useEffect(() => {
//     const handleWheel = (e: WheelEvent) => {
//       if (!locked) return;
//       e.preventDefault();
//       const dir = e.deltaY > 0 ? "down" : "up";
//       setProgress((prev) => {
//         const next = dir === "down"
//           ? Math.min(prev + 10, animationDuration)
//           : Math.max(prev - 10, 0);
//         if ((dir === "down" && next >= animationDuration) || (dir === "up" && next <= 0)) {
//           unlockScroll();
//         }
//         return next;
//       });
//     };

//     if (locked) window.addEventListener("wheel", handleWheel, { passive: false });
//     return () => window.removeEventListener("wheel", handleWheel);
//   }, [locked, animationDuration, unlockScroll]);

//   const getAnimatedStyle = (index: number) => {
//     const spring = useSpring({
//       from: { transform: "translate3d(0,0,0)" },
//       to: async (next) => {
//         const delta = progress;
//         switch (index) {
//           case 1:
//             await next({ transform: `translate3d(-${delta}px, 0, 0)` }); break;
//           case 2:
//             await next({ transform: `translate3d(0, -${delta}px, 0)` }); break;
//           case 3:
//             await next({ transform: `translate3d(0, ${delta}px, 0)` }); break;
//           case 4:
//             await next({ transform: `translate3d(${delta}px, -${delta}px, 0)` }); break;
//           case 5:
//             await next({ transform: `translate3d(${delta}px, 0, 0)` }); break;
//           default:
//             break;
//         }
//       },
//       config: { mass: 1, tension: 170, friction: 26 },
//     });
//     return spring;
//   };

//   return (
//     <>
//       {locked && <div ref={placeholderRef} style={{ height: initHeight }} />}
//       <div
//         className="cluster"
//         ref={containerRef}
//         style={{
//           ...clusterStyle,
//           width: progress ? "100vw" : "100%",
//           position: locked ? "fixed" : "relative",
//           top: locked ? `${lockOffset}` : "auto",
//           height,
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           color: "white",
//           fontSize: "2rem",
//           zIndex: 999,
//           margin: '0 auto'
//         }}
//       >
//         <div className="cluster--items" style={{ height, width }}>
//           {imageArray.map((index) => {
//             const customStyle = imageStyles[index - 1] || {};
//             const animStyle = getAnimatedStyle(index);
//             return (
//               <animated.div
//                 className={`cluster--items--img${index}`}
//                 key={`cluster--items--img${index}`}
//                 style={{
//                   ...customStyle,
//                   ...animStyle,
//                   display: progress / animationDuration === 1 ? "none" : "inherit",
//                 }}
//               >
//                 <AnimatedContent
//                   distance={0}
//                   direction="horizontal"
//                   reverse={false}
//                   config={{ tension: 60, friction: 20 }}
//                   initialOpacity={0.2}
//                   animateOpacity
//                   scale={0}
//                   threshold={0.2}
//                   delay={index * 50}
//                 >
//                   <img src={images[index - 1]} style={{ width: "100%" }} />
//                 </AnimatedContent>
//               </animated.div>
//             );
//           })}

//           {!locked && heading && (
//             <div
//               style={{
//                 ...(headingContainerStyle || {}),
//                 display: progress / animationDuration === 1 ? "none" : "block",
//               }}
//               className="cluster--items--heading--container"
//             >
//               <SplitText
//                 delay={headingDelay}
//                 customStyles={headingStyle}
//                 text={heading}
//                 textAlign="center"
//                 className="cluster--items--heading--container--heading"
//               />
//             </div>
//           )}

//           {revealContent && (
//             <div
//               className="cluster--items--reveal"
//               style={{
//                 ...revealStyle,
//                 transform: `translate(-50%, -50%) scale(${progress / animationDuration})`,
//                 left: revealLeft || "50%",
//                 top: revealTop || "20%",
//               }}
//             >
//               {revealContent}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default Cluster;


import React, { FC, useCallback, useEffect, useRef, useState } from "react";
import AnimatedContent from "./AnimatedContent";
import { SplitText } from "./SplitText";
import { useSpring, animated } from "@react-spring/web";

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
  lockOffset = "0px",
  animationDuration = 800,
  revealContent,
  heading,
  imageStyles = [],
  clusterStyle,
  headingStyle,
  revealBottom,
  revealLeft,
  revealRight,
  revealTop,
  revealStyle,
  headingContainerStyle,
  headingDelay = 100,
  changeHeadingFont,
  headingAnimationSpeed
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const [locked, setLocked] = useState(false);
  const [progress, setProgress] = useState(0);
  const [initHeight, setHeight] = useState(0);
  const scrollDirectionRef = useRef("down");
  const lastScrollY = useRef(window.scrollY);
  const canLockAgain = useRef(true);

  const parseOffset = (offset: string): number => {
    if (offset.endsWith("vh")) {
      return (parseFloat(offset) / 100) * window.innerHeight;
    }
    if (offset.endsWith("vw")) {
      return (parseFloat(offset) / 100) * window.innerWidth;
    }
    if (offset.endsWith("rem")) {
      const rem = parseFloat(
        getComputedStyle(document.documentElement).fontSize
      );
      return parseFloat(offset) * rem;
    }
    if (offset.endsWith("px")) {
      return parseFloat(offset);
    }
    return 0;
  };

  const lockOffsetPx = parseOffset(lockOffset);

  const lockScroll = () => {
    if (containerRef.current) {
      const h = containerRef.current.offsetHeight;
      setHeight(h);
      document.body.style.overflow = "hidden";
      setLocked(true);
      canLockAgain.current = false;
    }
  };

  const unlockScroll = useCallback(() => {
    if (containerRef.current) {
      document.body.style.overflow = "auto";
      containerRef.current.style.right = "0px";
      containerRef.current.style.width = "100%";
      setLocked(false);
      canLockAgain.current = true;

      if (placeholderRef.current) {
        const rect = placeholderRef.current.getBoundingClientRect();
        if (Math.abs(rect.top) > 5) {
          window.scrollBy(0, rect.top - lockOffsetPx);
        }
      }
    }
  }, [lockOffsetPx]);

  useEffect(() => {
    const updateDirection = () => {
      const y = window.scrollY;
      if (y !== lastScrollY.current) {
        scrollDirectionRef.current = y > lastScrollY.current ? "down" : "up";
        lastScrollY.current = y;
      }
    };

    window.addEventListener("scroll", updateDirection);
    return () => window.removeEventListener("scroll", updateDirection);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const dir = scrollDirectionRef.current;

        if (!locked) {
          if (dir === "down" && rect.top > lockOffsetPx + 10) {
            canLockAgain.current = true;
          } else if (dir === "up" && rect.bottom < window.innerHeight - 10) {
            canLockAgain.current = true;
          }
        }

        if (locked || !canLockAgain.current) return;

        if (
          dir === "down" &&
          rect.top <= lockOffsetPx &&
          rect.bottom > 0 &&
          progress < animationDuration
        ) {
          lockScroll();
        }

        if (
          dir === "up" &&
          rect.top >= lockOffsetPx - 20 &&
          rect.top <= lockOffsetPx + 50 &&
          progress > 0
        ) {
          lockScroll();
        }
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [locked, progress, lockOffsetPx, animationDuration]);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!locked) return;

      e.preventDefault();
      const dir = e.deltaY > 0 ? "down" : "up";

      setProgress((prev) => {
        const next =
          dir === "down"
            ? Math.min(prev + 10, animationDuration)
            : Math.max(prev - 10, 0);

        if (
          (dir === "down" && next >= animationDuration) ||
          (dir === "up" && next <= 0)
        ) {
          unlockScroll();
        }

        return next;
      });
    };

    if (locked) {
      window.addEventListener("wheel", handleWheel, { passive: false });
    }

    return () => {
      window.removeEventListener("wheel", handleWheel);
    };
  }, [animationDuration, locked, unlockScroll]);

  const getElementStyle = (index: number) => {
    const translationSpeed = progress;

    switch (index) {
      case 1:
        return { transform: `translateX(-${translationSpeed}px)` };
      case 2:
        return { transform: `translateY(-${translationSpeed}px)` };
      case 3:
        return { transform: `translateY(${translationSpeed}px)` };
      case 4:
        return {
          transform: `translate(${translationSpeed}px, -${translationSpeed}px)`,
        };
      case 5:
        return { transform: `translateX(${translationSpeed}px)` };
      default:
        return {};
    }
  };

  const revealSpring = useSpring({
    transform: `translate(-50%, -50%) scale(${progress / animationDuration})`,
    config: { tension: 80, friction: 30, velocity: 1 },
  });

  return (
    <>
      {locked && <div ref={placeholderRef} style={{ height: initHeight }} />}
      <div
        className="cluster"
        ref={containerRef}
        style={{
          ...clusterStyle,
          width: progress ? "100vw" : "100%",
          position: locked ? "fixed" : "relative",
          top: locked ? `${lockOffset}` : "auto",
          height,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          fontSize: "2rem",
          zIndex: 999,
          margin: '0 auto'
        }}
      >
        <div className="cluster--items" style={{ height, width }}>
          {imageArray.map((index) => {
            const customStyle = imageStyles[index - 1] || {};
            return (<div
              className={`cluster--items--img${index}`}
              key={`cluster--items--img${index}`}
              style={{
                ...getElementStyle(index),
                ...customStyle,
                display: progress / animationDuration == 1 ? "none" : "inherit",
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
                <img src={images[index - 1]} style={{ width: "100%" }} />
              </AnimatedContent>
            </div>
            );
          })}
          {!locked && heading && (
            <div
              style={{
                ...(headingContainerStyle ? headingContainerStyle : {}),
                display: progress / animationDuration === 1 ? "none" : "block",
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
          {revealContent ? (
            <animated.div
              className="cluster--items--reveal"
              style={{
                ...revealStyle,
                ...revealSpring,
                left: revealLeft ? revealLeft : "50%",
                top: revealTop ? revealTop : "20%",
              }}
            >
              {revealContent}
            </animated.div>
          ) : null}
        </div>
      </div>
    </>
  );
};

export default Cluster;

