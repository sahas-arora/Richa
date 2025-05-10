import { CSSProperties, useCallback, useState } from "react"
import { ContentWithBorder } from "./ContentWithBorder";


interface HoveredButtonProps {
    customStyle?: CSSProperties;
    text: string;
    borderHeight?: string;
    borderWidth?: string;
    borderRadius?: string;
    imageMargin?: string;
    textStyle?: CSSProperties;

}
export const HoveredButton = ({
    text,
    customStyle,
    borderHeight = "25px",
    borderRadius = "8px",
    borderWidth = "100px",
    imageMargin = "0px",
    textStyle
}: HoveredButtonProps) => {

    const [isHovering, setIsHovering] = useState<boolean>(false);

    const onMouseLeave = useCallback(() => {
        setIsHovering(false);
    }, []);

    return isHovering ? (
        <ContentWithBorder
            borderHeight={borderHeight}
            borderWidth={borderWidth}
            borderRadius={borderRadius}
            imageMargin={imageMargin}
            onMouseLeave={onMouseLeave}
            style={{ marginTop: "2rem" }}
        >
            <div
                style={{
                    ...customStyle,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    textAlign: 'center',
                    height: '100%',
                    fontFamily: 'AzSLight',

                    // color: '#808080'
                }}
            >
                {text}
            </div>
        </ContentWithBorder>
    ) : <p
        onMouseEnter={() => setIsHovering(true)}
        style={{
            ...textStyle,
            textDecoration: "none",
            // color: "#cccccc",
            marginTop: "2rem",
            // fontSize: "1rem",
            transition: "0.1s all ease-in",
        }}
    >
        {text}
    </p>;
}