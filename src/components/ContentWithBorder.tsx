/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { FC, ReactNode, useMemo } from "react";

type ContentWithBorderProps = {
  borderWidth: string | number;
  borderHeight: string | number;
  borderRadius: string | number;
  borderThickness?: string | number;
  borderColor?: string;
  imageMargin?: string | number;
  children?: ReactNode;
  disableBorder?: boolean;
  style?: React.CSSProperties;
  className?: string;
  onMouseLeave?: () => void;
};

// Convert any CSS unit (%, rem, em, vh, vw, px) to pixels
const convertToPx = (value: string | number, property = "height"): number => {
  if (typeof value === "number") return value;
  const temp = document.createElement("div");
  temp.style.position = "absolute";
  temp.style.visibility = "hidden";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  temp.style[property as any] = value;
  document.body.appendChild(temp);
  const pixels = parseFloat(getComputedStyle(temp)[property as any]);
  document.body.removeChild(temp);
  return pixels;
};

export const ContentWithBorder: FC<ContentWithBorderProps> = ({
  borderWidth,
  borderHeight,
  borderRadius,
  borderThickness = "1px",
  borderColor = "bisque",
  imageMargin = "20px",
  children,
  disableBorder = false,
  style,
  className = "",
  onMouseLeave,
}) => {
  const circleArray = [1, 2, 3, 4];
  const bgColor = "#141414";

  const {
    pxBorderWidth,
    pxBorderHeight,
    pxBorderRadius,
    pxBorderThickness,
    pxImageMargin,
  } = useMemo(
    () => ({
      pxBorderWidth: convertToPx(borderWidth, "width"),
      pxBorderHeight: convertToPx(borderHeight, "height"),
      pxBorderRadius: convertToPx(borderRadius),
      pxBorderThickness: disableBorder ? 0 : convertToPx(borderThickness),
      pxImageMargin: disableBorder ? 0 : convertToPx(imageMargin),
    }),
    [
      borderWidth,
      borderHeight,
      borderRadius,
      borderThickness,
      imageMargin,
      disableBorder,
    ]
  );

  const makeCircleStyle = (
    top: number,
    left: number,
    backgroundColor: string,
    zIndex: number,
    clipPath?: string,
    transparentCircle = false
  ): React.CSSProperties => ({
    position: "absolute",
    boxSizing: "border-box",
    height: pxBorderRadius,
    width: pxBorderRadius,
    borderRadius: "50%",
    backgroundColor: transparentCircle ? "#000" : backgroundColor,
    mixBlendMode: transparentCircle ? "destination-out" : "normal",
    pointerEvents: "none", // Make them non-interactive
    // position: "absolute",
    // boxSizing: "border-box",
    // height: pxBorderRadius,
    // width: pxBorderRadius,
    // borderRadius: "50%",
    // backgroundColor: backgroundColor, // now can be transparent
    top,
    left,
    zIndex,
    clipPath,
    // backdropFilter: backgroundColor === "transparent" ? "blur(0px)" : undefined,
    // WebkitBackdropFilter: backgroundColor === "transparent" ? "blur(0px)" : undefined,
  });

  return (
    <div
      className={`border ${className}`}
      style={{
        backgroundColor: borderColor,
        height: pxBorderHeight,
        width: pxBorderWidth,
        position: "relative",
        padding: pxBorderThickness,
        boxSizing: "border-box",
        transition: "all 0.4s ease",
        ...style,
      }}
      onMouseLeave={onMouseLeave}
    >
      {/* Outer Circles */}
      {circleArray.map((item) => {
        let top = 0;
        let left = 0;
        switch (item) {
          case 1:
            top = -pxBorderRadius / 2;
            left = -pxBorderRadius / 2;
            break;
          case 2:
            top = -pxBorderRadius / 2;
            left = pxBorderWidth - pxBorderRadius / 2;
            break;
          case 3:
            top = pxBorderHeight - pxBorderRadius / 2;
            left = pxBorderWidth - pxBorderRadius / 2;
            break;
          case 4:
            top = pxBorderHeight - pxBorderRadius / 2;
            left = -pxBorderRadius / 2;
            break;
        }
        return (
          <div
            key={`circle-${item}`}
            className={`circle${item}`}
            style={makeCircleStyle(top, left, bgColor, 4)}
          />
        );
      })}

      {/* Inner Border */}
      <div
        className="inner-border"
        style={{
          backgroundColor: bgColor,
          height: "100%",
          width: "100%",
          position: "relative",
          zIndex: 1,
          padding: pxImageMargin,
          boxSizing: "border-box",
          transition: "all 0.4s ease",
        }}
      >
        {/* Inner Circles */}
        {circleArray.map((item) => {
          let top = 0;
          let left = 0;
          let clipPath = "";

          switch (item) {
            case 1:
              top = -pxBorderRadius / 2;
              left = -pxBorderRadius / 2;
              clipPath = "polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)";
              break;
            case 2:
              top = -pxBorderRadius / 2;
              left = pxBorderWidth - pxBorderRadius / 2 - 2 * pxBorderThickness;
              clipPath = "polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)";
              break;
            case 3:
              top = pxBorderHeight - pxBorderRadius / 2 - 2 * pxBorderThickness;
              left = pxBorderWidth - pxBorderRadius / 2 - 2 * pxBorderThickness;
              clipPath = "polygon(0% 0%, 50% 0%, 50% 50%, 0% 50%)";
              break;
            case 4:
              top = pxBorderHeight - pxBorderRadius / 2 - 2 * pxBorderThickness;
              left = -pxBorderRadius / 2;
              clipPath = "polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)";
              break;
          }

          return (
            <div
              key={`inner-circle-${item}`}
              className={`inner-circle${item}`}
              style={makeCircleStyle(top, left, borderColor, 3, clipPath)}
            />
          );
        })}

        {/* Image Circles */}
        {circleArray.map((item) => {
          let top = 0;
          let left = 0;
          let clipPath = "";

          switch (item) {
            case 1:
              top = -pxBorderRadius / 2;
              left = -pxBorderRadius / 2;
              clipPath = "polygon(50% 50%, 100% 50%, 100% 100%, 50% 100%)";
              break;
            case 2:
              top = -pxBorderRadius / 2;
              left =
                pxBorderWidth -
                pxBorderRadius / 2 -
                2 * pxBorderThickness -
                2 * pxImageMargin;
              clipPath = "polygon(0% 50%, 50% 50%, 50% 100%, 0% 100%)";
              break;
            case 3:
              top =
                pxBorderHeight -
                pxBorderRadius / 2 -
                2 * pxBorderThickness -
                2 * pxImageMargin;
              left =
                pxBorderWidth -
                pxBorderRadius / 2 -
                2 * pxBorderThickness -
                2 * pxImageMargin;
              clipPath = "polygon(0% 0%, 50% 0%, 50% 50%, 0% 50%)";
              break;
            case 4:
              top =
                pxBorderHeight -
                pxBorderRadius / 2 -
                2 * pxBorderThickness -
                2 * pxImageMargin;
              left = -pxBorderRadius / 2;
              clipPath = "polygon(50% 0%, 100% 0%, 100% 50%, 50% 50%)";
              break;
          }

          return (
            <div
              key={`image-circle-${item}`}
              className={`image-circle${item}`}
              style={makeCircleStyle(top, left, "transparent", 2, clipPath)}
            />
          );
        })}

        {children}
      </div>
    </div>
  );
};
