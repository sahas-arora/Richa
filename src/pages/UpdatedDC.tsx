import React, { useEffect, useMemo, useRef, useState } from "react";
import richa_cutout_dc from "../assets/images/campaigns/richa_cutout_dc.jpg";

import "../sass/pages/updatedDC.scss";
import { useOverlayScroll } from "../hooks/useOverlayScroll";

import instaImage_1 from "../assets/images/campaigns/instaReels/dc_instaReel-1.png"
import instaImage_2 from "../assets/images/campaigns/instaReels/dc_instaReel-2.png"
import instaImage_3 from "../assets/images/campaigns/instaReels/dc_instaReel-3.png"
import instaImage_4 from "../assets/images/campaigns/instaReels/dc_instaReel-4.png"

const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../assets/images/campaigns/introPhotos/DC_*.png",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const imagesData = [
    { src: images[0], xStart: 70, xEnd: 150, yStart: 40, yEnd: -100 }, // Image 1
    { src: images[1], xStart: 50, xEnd: -120, yStart: 40, yEnd: -150 }, // Image 2
    { src: images[2], xStart: 50, xEnd: 100, yStart: 30, yEnd: 120 },   // Image 3
    { src: images[3], xStart: 35, xEnd: -100, yStart: 35, yEnd: 100 }, // Image 4
    { src: images[4], xStart: 35, xEnd: 120, yStart: 20, yEnd: 80 },   // Image 5
];

const instaImages = [
    instaImage_1,
    instaImage_2,
    instaImage_3,
    instaImage_4,
]


export const UpdatedDC = () => {
    const [virtualScrollY, setVirtualScrollY] = useState(0);
    const containerRef = useRef(null);
    const [isUnlocked, setIsUnlocked] = useState(false);
    const unlockAt = 900;

    useEffect(() => {
        const handleWheel = (e) => {
            if (!isUnlocked) {
                e.preventDefault(); // prevent actual scroll
                setVirtualScrollY((prev) => {
                    const next = Math.min(prev + e.deltaY, unlockAt);
                    if (next >= unlockAt) {
                        setIsUnlocked(true);
                        containerRef.current.style.position = '';
                    }
                    return next;
                });
            }
        };

        if (!isUnlocked) {
            containerRef.current.style.position = 'fixed';
            containerRef.current.style.width = '100vw';
            window.addEventListener('wheel', handleWheel, { passive: false });
        }

        return () => {
            window.removeEventListener('wheel', handleWheel);
            document.body.style.position = '';
        };
    }, [isUnlocked, unlockAt]);


    const renderInstaImages = useMemo(() => {
        return instaImages.map((img, i) => (
            <img key={i} src={img} className="dc-insta-image" />
        ));
    }, []);


    useEffect(() => {
        const vs = virtualScrollY;
        // img 1
        const el1 = document.getElementById('container-header-img-1');
        if (el1) {
            // const previousTop = parseInt(window.getComputedStyle(el1).left.split('px')[0]);
            if (vs > 0) {
                el1.style.transform = `translateX(${vs}px)`; // move it 100px to the right
                // el1.style.left = `${previousTop + vs}px`;
            }
        }

        // img 2
        const el2 = document.getElementById('container-header-img-2');
        if (el2) {
            // const previousTop = parseInt(window.getComputedStyle(el2).top.split('px')[0]);
            if (vs > 0) {
                el2.style.transform = `translateY(${vs}px)`;
            }
        }

        // // img 3
        const el3 = document.getElementById('container-header-img-3');
        if (el3) {
            if (vs > 0) {
                el3.style.transform = `translateY(${-vs}px)`;
            }
        }
        // // img 4
        const el4 = document.getElementById('container-header-img-4');
        if (el4) {
            if (vs > 0) {
                el4.style.transform = `translateX(${-vs}px)`;
            }
        }
        // // img 5
        const el5 = document.getElementById('container-header-img-5');
        if (el5) {
            if (vs > 0) {
                el5.style.transform = `translate(${-vs}px, ${-vs}px)`;

            }
        }

    }, [virtualScrollY])

    const overlayHeight = useOverlayScroll();



    console.log('this - ', `translateY(${overlayHeight}px)`)
    return (
        <div className="campaigns-container" ref={containerRef}>
            <section className="campaings-header">
                <div className="campaigns-container-imageHeading-container">
                    <h1
                        className="campaigns-container-imageHeading-container-heading"

                    >
                        CAMPAIGNS
                    </h1>
                    {imagesData.map((img, i) => (
                        <img
                            key={i}
                            src={img.src}
                            alt={`Digital_Campaign_${i}`}
                            id={`container-header-img-${i + 1}`}
                            className={`campaigns-container-imageHeading-container__photo campaigns-container-imageHeading-container__photo--p${i + 1}`}
                        />
                    ))}
                </div>
            </section>


            <section className="campaigns-container-richa-intro">
                <h2 className="campaigns-container-richa-intro-h2">
                    DIGITAL CAMPAIGNS BY RICHA GOYAL SEKRI
                </h2>

                <div style={{ position: "relative" }}>
                    <div className="hero-section">
                        <img src={richa_cutout_dc} className="campaigns-container-richa-intro-img" />

                        <div className="campaigns-container-richa-intro-p">
                            Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen and a deep-rooted passion for the gem and jewelry industry. Armed with a Bachelor’s degree in Commerce, an MBA, and specialized training from the Gemological Institute of America (GIA), she combines business strategy with captivating storytelling to craft impactful digital campaigns.
                            <div
                                className="hero-overlay"
                                style={{ transform: `translateY(${-overlayHeight * 5}px)` }}
                            />
                        </div>
                    </div>
                </div>
            </section>

            <div className="dc-insta-row-1">
                {
                    renderInstaImages
                }
            </div>

            <div style={{ height: '1000px' }} />

            {/* <section className="process-container">
                <h2>RICHA'S PROCESS INCLUDES<br />SIX STEPS:</h2>
                <div className="process-text">
                    <ul className="process-steps">
                        {steps.map((step, index) => (
                            <li key={index}>{index + 1}. {step}</li>
                        ))}
                    </ul>
                    <div className="contact-now">Let's Talk</div>
                </div>

                {imagesProcess.map((src, idx) => (
                    <motion.img
                        ref={imageRef}
                        translate={"yes"}
                        style={{
                            position: "absolute"
                        }}
                        src={src} className={`process-image process-image-${idx + 1}`} alt={`Process Step ${idx + 1}`} />
                ))}
            </section>

            <div className="dc-insta-row-2">
                {
                    renderInstaImages
                }
            </div> */}
        </div>
    );
}