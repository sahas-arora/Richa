import React, { CSSProperties, useMemo, useState } from "react";
import { ContentWithBorder } from "./ContentWithBorder";

import "../sass/components/hoverbutton.scss";

interface HoveredButtonProps {
  customStyle?: CSSProperties;
  text: string;
  borderHeight?: string;
  borderWidth?: string;
  borderRadius?: string;
  imageMargin?: string;
  leftDistance?: string;
  textStyle?: CSSProperties;
  animationSpeed?: number;
  onClick?: () => void;
  buttonStyle?: React.CSSProperties;
  initialTextPosition?: React.CSSProperties['textAlign'];
  initialTextColor?: string;
  alignContent?: React.CSSProperties['alignContent'];
}

export const HoveredButton = ({
  text,
  // customStyle,
  borderHeight = "25px",
  borderRadius = "8px",
  borderWidth = "100px",
  imageMargin = "0px",
  leftDistance = "0px",
  textStyle,
  onClick,
  initialTextPosition = "left",
  initialTextColor,
  buttonStyle,
  alignContent
}: HoveredButtonProps) => {
  const [isHovering, setIsHovering] = useState<boolean>(false);

  const renderButton = useMemo(() => {
    return (
      <ContentWithBorder
        borderHeight={borderHeight}
        borderWidth={borderWidth}
        borderRadius={borderRadius}
        imageMargin={imageMargin}
        style={buttonStyle}
        {...(isHovering ? {} : { disableBorder: true, borderColor: "#141414" })}
      >
        <div
          onMouseEnter={() => {
            // if (leftDistance !== "0px" || typeof leftDistance !== "string") return;
            return setIsHovering(true)
          }}
          style={{
            ...textStyle,
            // border: "1px solid red",
            // fontSize: width > 600 && "1.5rem",
            // fontSize: width < 600 ? "1.2rem" : "1.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            textAlign: isHovering ? "center" : initialTextPosition,
            height: "100%",
            fontFamily: "AzSLight",
            color: initialTextColor && !isHovering ? "#cccccc" : "#c9b083",
            marginLeft: isHovering ? "0" : `-${leftDistance}`,
            transition: "all 0.05s ease",
          }}
        >
          {text}
        </div>
      </ContentWithBorder>
    );
  }, [borderHeight, borderRadius, borderWidth, buttonStyle, imageMargin, initialTextColor, initialTextPosition, isHovering, leftDistance, text, textStyle]);

  return (
    <div
      style={{ paddingTop: "1rem", width: borderWidth, alignContent }}
      onMouseLeave={() => setIsHovering(false)}
      onClick={onClick}
      className="hover-button"
    >
      {renderButton}
    </div>
  );
};
