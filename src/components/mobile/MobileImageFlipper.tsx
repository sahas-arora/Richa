import React, { useEffect, useState } from "react";
import { ContentWithBorder } from "../ContentWithBorder";

interface MobileImageCarouselProps {
    images: string[];
    interval?: number; // in milliseconds
}

const MobileImageFlipper: React.FC<MobileImageCarouselProps> = ({
    images,
    interval = 1000,
}) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % images.length);
        }, interval);

        return () => clearInterval(timer);
    }, [images.length, interval]);

    return (
        <ContentWithBorder
            borderHeight={"30rem"}
            borderWidth={"90vw"}
            borderRadius="20px"
            disableBorder
        >
            <div
                alt="Rotating"
                style={{
                    backgroundImage: `url(${images[index]}`,
                    width: "100%", height: "100%", backgroundPosition: "center", backgroundSize: "cover"
                }}
            />
        </ContentWithBorder>
    );
};

export default MobileImageFlipper;
