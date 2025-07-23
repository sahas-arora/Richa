import "../sass/components/gradientText.scss";
import React, { ReactNode } from "react";

interface GradientTextProps {
    children: ReactNode;
    className?: string;
    colors?: string[];
    animationSpeed?: number;
    showBorder?: boolean;
    style?: React.CSSProperties;
    textAlign?: React.CSSProperties["textAlign"];
}

export default function GradientText({
    children,
    className = "",
    colors = ["#C9B083 0%", "#635741 100%"], // Default colors
    animationSpeed = 8, // Default animation speed in seconds
    showBorder = false, // Default overlay visibility
    style,
    textAlign
}: GradientTextProps) {
    const gradientStyle: React.CSSProperties = {
        backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
        animationDuration: `${animationSpeed}s`,
        backgroundColor: "transparent",
        textAlign
    };

    return (
        <div style={style ? style : {}} className={`animated-gradient-text ${className}`}>
            {showBorder && <div className="gradient-overlay" style={gradientStyle}></div>}
            <div className="gradient-text-content" style={gradientStyle}>{children}</div>
        </div>
    );
}
