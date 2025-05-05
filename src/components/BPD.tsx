import MetallicPaint, { parseLogoImage } from "./MetallicPaint";
import { useState, useEffect } from 'react';

// replace with your own SVG
// NOTE: your SVG should have a bit of padding around the shape, to keep it from being cut off
// it should also have black fill color, to allow the metallic effect to show through the mask
import logo from '../assets/images/icons/BPD.svg';

export const Component = () => {
    const [imageData, setImageData] = useState<ImageData | null>(null);

    useEffect(() => {
        async function loadDefaultImage() {
            try {
                const response = await fetch(logo);
                const blob = await response.blob();
                const file = new File([blob], "default.png", { type: blob.type });

                const parsedData = await parseLogoImage(file);
                setImageData(parsedData?.imageData ?? null);

            } catch (err) {
                console.error("Error loading default image:", err);
            }
        }

        loadDefaultImage();
    }, []);


    return (
        <div style={{ width: '100%', height: '100vh', backgroundColor: "red" }}>
            <MetallicPaint
                imageData={imageData ?? new ImageData(1, 1)}
                params={{ edge: 0, patternBlur: 0.005, patternScale: 2, refraction: 0.015, speed: 1, liquid: 0.08 }}
            />
        </div>
    );
}