import AnimatedContent from "../../components/AnimatedContent";
import MobileImageFlipper from "../../components/mobile/MobileImageFlipper";
import useWindowDimensions from "../../hooks/useWindowDimensions";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../../assets/images/landing/compressed/Richa_Goyal_Landing_*.jpg",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const MobileHomeHeader = ({ isSplash = false }) => {
    const { width } = useWindowDimensions();

    return (
        <div className="intro-container">
            <div className="text-container">
                {isSplash ? (
                    <>
                        <h1>
                            <AnimatedContent
                                distance={0}
                                config={{ tension: 100, friction: 20 }}
                                // increase scale on initial load
                                scale={0}
                                toScale={1}
                            >
                                RICHA <br /> GOYAL SIKRI
                            </AnimatedContent>
                        </h1>
                        <div className="overlay"></div>
                    </>
                ) :
                    (
                        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                            <h1>
                                <AnimatedContent
                                    distance={180}
                                    config={{ tension: 150, friction: 40 }}
                                    initialOpacity={1}
                                    scale={1}
                                    toScale={1}
                                    className="header-colour-1"
                                >
                                    RICHA
                                    <br />
                                    GOYAL SIKRI
                                </AnimatedContent>
                            </h1>
                            <MobileImageFlipper images={images} />
                            <AnimatedContent
                                distance={0}
                                // config={{ tension: 90, friction: 20, }}
                                initialOpacity={0}
                                delay={100}
                                direction="vertical"
                                // come back to original scale when spalsh screen is removed
                                className="header-colour-3"
                            >

                                <p
                                    className="intro-container-sub-heading"
                                    style={{ opacity: isSplash ? 0 : 1, margin: "1rem 0" }}
                                >
                                    Journalist, Gemologist, Author,<br /> Digital Storyteller
                                </p>
                            </AnimatedContent>
                            <p
                                className="intro-container-sub-heading-sub"
                                style={{ opacity: isSplash ? 0 : 1, width: "100%", margin: width < 600 && "0rem 0" }}

                            >
                                <AnimatedContent
                                    distance={0}
                                    // config={{ tension: 90, friction: 20, }}
                                    initialOpacity={0}
                                    delay={100}
                                    direction="vertical"
                                    // come back to original scale when spalsh screen is removed
                                    className="header-colour-3"
                                >
                                    Specialising in Gemstones, Diamonds, <br /> Vintage
                                    and Contemporary Jewellery.

                                </AnimatedContent>
                            </p>

                        </div>
                    )}
            </div>
        </div>
    );
};

export default MobileHomeHeader;
