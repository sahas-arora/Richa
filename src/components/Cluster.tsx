import React, { FC, useRef } from "react";
import AnimatedContent from "./AnimatedContent";
import { SplitText } from "./SplitText";
import useWindowDimensions from "../hooks/useWindowDimensions";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/campaigns/introPhotos/DC_*.png",
  { eager: true }
);
const defaultImages = Object.values(imagesMap).map((mod) => mod.default);
const imageArray = [1, 2, 3, 4, 5];

export interface ClusterProps {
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
  imageCreditStyles?: [
    React.CSSProperties,
    React.CSSProperties,
    React.CSSProperties,
    React.CSSProperties,
    React.CSSProperties,
  ],
  imageCredits?: string[];
  headingContainerStyle?: React.CSSProperties;
  revealTop?: string;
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
  heading,
  imageStyles = [],
  clusterStyle,
  headingStyle,
  headingContainerStyle,
  headingDelay = 100,
  imageCreditStyles = [],
  imageCredits = []
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const placeholderRef = useRef<HTMLDivElement | null>(null);
  const locked = false;
  const progress = 0;
  const initHeight = 0;
  const { width: windowWidth } = useWindowDimensions();

  if (windowWidth < 600) return null;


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
                className=""
              >
                <img src={images[index - 1]} style={{ width: "100%" }} />
                <p style={{
                  position: "absolute",
                  ...(imageCreditStyles[index - 1] || {}),
                  fontWeight: 500,
                  fontFamily: "Inter",
                  margin: "0 auto",
                  opacity: 1
                }}>
                  {imageCredits[index - 1]}
                </p>
              </AnimatedContent>
            </div>
          ))}

          {!locked && heading && (
            <div
              style={{
                ...(headingContainerStyle || {}),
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
        </div>
      </div>
    </>
  );
};

export default Cluster;


