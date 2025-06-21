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
  clusterMargin?: string;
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
  clusterMargin,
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
        <div className="cluster--items" style={{ height, width, margin: clusterMargin }}>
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
                <img src={images[index - 1]} style={{ width: "100%" }} />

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


