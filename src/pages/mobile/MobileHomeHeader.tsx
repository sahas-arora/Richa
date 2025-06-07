import React, { useEffect, useState } from "react";
import AnimatedContent from "../../components/AnimatedContent";
import MobileImageFlipper from "../../components/mobile/MobileImageFlipper";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../../assets/images/landing/compressed/Richa_Goyal_Landing_*.jpg",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const MobileHomeHeader = ({ isSplash = false }) => {

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize(); // check on load
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="intro-container">
            <div className="text-container">
                {isSplash ? (
                    <>
                        <AnimatedContent
                            distance={0}
                            config={{ tension: 100, friction: 20 }}
                            // increase scale on initial load
                            scale={0}
                            toScale={1.3}
                            className="header-colour-1"

                        >
                            <h1>
                                RICHA GOYAL SIKRI
                            </h1>
                        </AnimatedContent>
                        <div className="overlay"></div>
                    </>
                ) : (
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <h1>
                            <AnimatedContent
                                distance={0}
                                config={{ tension: 90, friction: 20 }}
                                // config={{ tension: 90, friction: 20, }}
                                initialOpacity={1}
                                // come back to original scale when spalsh screen is removed
                                // direction="vertical"
                                scale={1.3}
                                toScale={1}
                                className={`header-colour-1`}

                            >
                                RICHA GOYAL SIKRI
                            </AnimatedContent>
                        </h1>
                        <AnimatedContent
                            distance={0}
                            // config={{ tension: 90, friction: 20, }}
                            initialOpacity={0}
                            delay={100}
                            direction="vertical"
                            // come back to original scale when spalsh screen is removed
                            scale={1.3}
                            toScale={1}
                            className="header-colour-1"

                        >
                            {/* <MobileImageFlipper images={images} /> */}
                            <p
                                className="intro-container-sub-heading"
                                style={{ opacity: isSplash ? 0 : 1 }}
                            >
                                <AnimatedContent
                                    distance={20}
                                    direction="vertical"
                                    reverse={false}
                                    config={{ tension: 80, friction: 20 }}
                                    initialOpacity={0}
                                    animateOpacity
                                    scale={1}
                                    threshold={0.2}
                                    className="header-colour-2"
                                >
                                    Journalist, Gemologist, Author, Digital Storyteller
                                </AnimatedContent>
                            </p>
                            <p
                                className="intro-container-sub-heading-sub"
                                style={{ opacity: isSplash ? 0 : 1, width: "100%" }}

                            >
                                <AnimatedContent
                                    distance={20}
                                    direction="vertical"
                                    reverse={false}
                                    config={{ tension: 80, friction: 20 }}
                                    initialOpacity={0}
                                    animateOpacity
                                    scale={1}
                                    threshold={0.2}
                                    delay={500}
                                    className="header-colour-3"
                                >
                                    Specialising in Gemstones, Diamonds, Vintage
                                    <br />
                                    and Contemporary Jewellery.
                                </AnimatedContent>
                            </p>
                        </AnimatedContent>

                    </div>
                )}
            </div>
        </div>
    );
};

export default MobileHomeHeader;
