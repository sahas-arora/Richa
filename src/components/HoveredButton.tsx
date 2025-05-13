import { CSSProperties, useMemo, useState } from "react";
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
  // buttonStyle
}: HoveredButtonProps) => {
  const [isHovering, setIsHovering] = useState<boolean>(false);

  const renderButton = useMemo(() => {
    return (
      <ContentWithBorder
        borderHeight={borderHeight}
        borderWidth={borderWidth}
        borderRadius={borderRadius}
        imageMargin={imageMargin}
        {...(isHovering ? {} : { disableBorder: true, borderColor: "#141414" })}
      >
        <div
          style={{
            ...textStyle,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            textAlign: "center",
            height: "100%",
            fontFamily: "AzSLight",
            color: "#808080",
            marginLeft: isHovering ? "0" : `-${leftDistance}`,
            transition: "margin .2s ease-in-out",
          }}
        >
          {text}
        </div>
      </ContentWithBorder>
    );
  }, [isHovering]);

  return (
    <div
      style={{ marginTop: "2rem" }}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={onClick}
      className="hover-button"
    >
      {renderButton}
    </div>
  );
};
