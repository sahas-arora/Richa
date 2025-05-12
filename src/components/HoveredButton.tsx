import { CSSProperties, useCallback, useState } from "react";
import { motion } from "framer-motion";
import { ContentWithBorder } from "./ContentWithBorder";

interface HoveredButtonProps {
    customStyle?: CSSProperties;
    text: string;
    borderHeight?: string;
    borderWidth?: string;
    borderRadius?: string;
    imageMargin?: string;
    textStyle?: CSSProperties;
    animationSpeed?: number;
    onClick?: () => void;
    buttonStyle?: React.CSSProperties;
}

export const HoveredButton = ({
    text,
    customStyle,
    borderHeight = "25px",
    borderRadius = "8px",
    borderWidth = "100px",
    imageMargin = "0px",
    textStyle,
    onClick,
    buttonStyle
}: HoveredButtonProps) => {
    const [isHovering, setIsHovering] = useState<boolean>(false);

    const handleMouseEnter = useCallback(() => setIsHovering(true), []);
    const handleMouseLeave = useCallback(() => setIsHovering(false), []);


    const onMouseLeave = useCallback(() => {
        setIsHovering(false);
    }, []);

    return (

        isHovering ? (
            <motion.div
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}

                onClick={onClick}
                // whileHover={{
                //     transition: { duration: 0.02 },
                // }}
                // key="hovered"
                // initial={{ opacity: 0, scale: 0.95 }
                // }
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                style={buttonStyle ?? {}}
            >
                <ContentWithBorder
                    borderHeight={borderHeight}
                    borderWidth={borderWidth}
                    borderRadius={borderRadius}
                    imageMargin={imageMargin}
                    onMouseLeave={onMouseLeave}
                >
                    <div
                        style={{
                            ...customStyle,
                            fontSize: "1.2rem",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            textAlign: "center",
                            height: "100%",
                            fontFamily: "AzSRegular",
                            cursor: "pointer",

                        }}
                    >
                        <a>
                            {text}
                        </a>
                    </div>
                </ContentWithBorder>
            </motion.div >
        ) : (
            <motion.p
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                key="default"
                whileHover={{
                    transition: { duration: 0.02 },
                }}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                style={{
                    ...textStyle,
                    textDecoration: "none",
                    marginTop: "2rem",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                    fontSize: "1.2rem"
                }}
            >
                {text}
            </motion.p>
        )
    );
};
