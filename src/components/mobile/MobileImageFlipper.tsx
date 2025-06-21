import React, { useEffect, useState } from "react";
import { ContentWithBorder } from "../ContentWithBorder";
import AnimatedContent from "../AnimatedContent";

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
        <AnimatedContent
            animateOpacity={true}
            initialOpacity={0}
            delay={500}
            distance={0}
        >
            <ContentWithBorder
                borderHeight={"18rem"}
                borderWidth={"50vw"}
                borderRadius="20px"
                disableBorder
                style={{ margin: "1rem auto" }}
            >
                <div

                    style={{
                        backgroundImage: `url(${images[index]}`,
                        width: "100%", height: "100%", backgroundPosition: "center", backgroundSize: "cover"
                    }}
                />
            </ContentWithBorder>
        </AnimatedContent>
    );
};

export default MobileImageFlipper;
