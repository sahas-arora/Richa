import React, { useEffect, useState } from "react";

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
        <div style={{ width: "50%", height: "50%", overflow: "hidden" }}>
            <img
                src={images[index]}
                alt="Rotating"
                style={{ width: "100%", height: "auto", borderRadius: "1rem" }}
            />
        </div>
    );
};

export default MobileImageFlipper;
