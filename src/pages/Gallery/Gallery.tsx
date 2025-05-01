import React, { useCallback, useEffect, useRef, useState } from "react";

import "../../sass/main.scss";
import { gsap, } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { ImageWithBorder } from "../../components/Image";
import { motion } from "framer-motion";


const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../../assets/images/gallery/gallery_*.png",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Gallery = () => {

    const [activeThumbnail, setActiveThumbnail] = useState<HTMLDivElement | null>(null);
    const galleryInitialized = useRef(false);

    const animateThumbnail = useCallback((thumbnail: HTMLDivElement | null, isActive: boolean) => {
        if (!thumbnail) return;
        gsap.to(thumbnail, {
            borderColor: isActive ? '#fff' : 'transparent', // Use transparent instead of red
            opacity: isActive ? 1 : 0.5,
            scale: isActive ? 1.3 : 1,
            zIndex: isActive ? 10000 : 1,
            duration: 0.3,
            ease: "power1.out",
            borderWidth: isActive ? '2px' : '1px', // Control border separately
            borderStyle: 'solid'
        });


    }, []);

    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
        return () => setIsVisible(false);
    }, []);



    useEffect(() => {
        if (galleryInitialized.current) return;
        galleryInitialized.current = true;

        gsap.registerPlugin(ScrollTrigger);

        const minimap = document.querySelector(".minimap .preview");
        const fullSizeContainer = document.querySelector(".images");


        const getRandomLeft = () => {
            const values = [-15, -7.5, 0, 7.5, 15];
            return values[Math.floor(Math.random() * values.length)] + 'px';
        }

        if (minimap) minimap.innerHTML = '';
        if (fullSizeContainer) fullSizeContainer.innerHTML = '';

        for (let i = 0; i < 16; i++) {
            const randomLeft = getRandomLeft();
            const imagePath = images[i % images.length];

            // Create thumbnail
            const thumbnailDiv = document.createElement('div');
            thumbnailDiv.className = 'img-thumbnail';
            thumbnailDiv.style.left = randomLeft;
            thumbnailDiv.style.position = "relative";

            const imgThumbnail = document.createElement('img');
            imgThumbnail.src = imagePath;
            thumbnailDiv.appendChild(imgThumbnail);
            minimap?.appendChild(thumbnailDiv);

            //Create Gallery Intro Div

            // Create full size image
            const imgDiv = document.createElement('div');
            imgDiv.className = 'img';
            imgDiv.style.left = randomLeft;

            const galleryIntroDiv = document.createElement('div');
            galleryIntroDiv.className = "intro-container";
            galleryIntroDiv.style.height = "50vh";
            galleryIntroDiv.style.width = "100vw";
            galleryIntroDiv.style.border = "1px solid red";
            const galleryIntroH1 = document.createElement('h1');
            galleryIntroDiv.appendChild(galleryIntroH1);

            const imgFull = document.createElement('img');
            imgFull.src = imagePath;
            imgDiv.appendChild(imgFull);
            fullSizeContainer.appendChild(imgDiv);

            ScrollTrigger.create({
                trigger: imgDiv,
                start: "top center",
                end: "bottom center",
                onToggle: self => {
                    if (self.isActive) {
                        // Deactivate current active thumbnail if exists
                        if (activeThumbnail && activeThumbnail !== thumbnailDiv) {

                            animateThumbnail(activeThumbnail, false);
                        }
                        // Activate new thumbnail
                        animateThumbnail(thumbnailDiv, true);
                        setActiveThumbnail(thumbnailDiv);
                    }
                    else if (activeThumbnail !== thumbnailDiv) {
                        // Only deactivate if this was the active thumbnail
                        animateThumbnail(thumbnailDiv, false);
                        setActiveThumbnail(null);
                    }
                }
            })
        }
    }, [activeThumbnail, animateThumbnail]);


    return (
        <>
            {/* <motion.div
                initial={{ opacity: 0, z: 500 }}
                animate={{
                    opacity: isVisible ? 1 : 0,

                    z: 200,
                }}
                transition={{
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1], // Custom easing curve for smoothness
                }}
                className="intro-container"
            >
                <motion.h1
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    GALLERY
                </motion.h1>
            </motion.div> */}
            <div className="gallery">
                <div className="minimap">
                    <div className="preview">
                    </div>
                </div>
                <div className="images">
                    <ImageWithBorder borderHeight={"1000px"} borderWidth={"800px"} borderRadius={"20px"} disableBorder={false}>
                        {/* {renderGallery()} */}
                    </ImageWithBorder>
                </div>
            </div>
        </>
    )
}