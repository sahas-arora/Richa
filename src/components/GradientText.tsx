import useWindowDimensions from "../hooks/useWindowDimensions";
import "../sass/components/gradientText.scss";
import React, { ReactNode } from "react";

interface GradientTextProps {
    children: ReactNode;
    className?: string;
    colors?: string[];
    animationSpeed?: number;
    showBorder?: boolean;
    style?: React.CSSProperties;
}

export default function GradientText({
    children,
    className = "",
    colors = ["#C9B083 0%", "#635741 100%"], // Default colors
    animationSpeed = 8, // Default animation speed in seconds
    showBorder = false, // Default overlay visibility
    style
}: GradientTextProps) {
    const { width } = useWindowDimensions();
    const gradientStyle: React.CSSProperties = {
        backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
        animationDuration: `${animationSpeed}s`,
        backgroundColor: "transparent",
        textAlign: width < 600 ? "center" : "center"
    };

    return (
        <div style={style ? style : {}} className={`animated-gradient-text ${className}`}>
            {showBorder && <div className="gradient-overlay" style={gradientStyle}></div>}
            <div className="text-content" style={gradientStyle}>{children}</div>
        </div>
    );
}
