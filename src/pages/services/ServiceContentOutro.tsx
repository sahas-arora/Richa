import { AnimatePresence } from "framer-motion";
import AnimatedContent from "../../components/AnimatedContent";
import GradientText from "../../components/GradientText";
import TiltedCard from "../../components/TiltedCard";
import { ReactNode } from "react";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { ImageSlider } from "../../components/mobile/ImageSlider";




export const ServiceOutroContent = ({ renderProcessHeading = false, titledCardImg1, titledCardImg2, leftSide, mobileFlipperImages }: { titledCardImg1: string; titledCardImg2: string, leftSide: ReactNode; renderProcessHeading?: boolean; mobileFlipperImages?: string[] }): ReactNode => {
    const { width } = useWindowDimensions();
    return (

        <>
            <AnimatedContent
                initialOpacity={0}
                distance={10}
                delay={0}
                direction="vertical"
                reverse={false}
                config={{ tension: 80, friction: 30 }}
                animateOpacity
                scale={1}
                threshold={0.2}
                className="service-outro-container"
            >
                {renderProcessHeading && <GradientText
                    animationSpeed={2}
                    className="profile--researchTitle"
                    style={{ margin: width > 600 ? "3rem auto 3rem auto" : "0rem auto 0 auto", fontSize: width < 600 && "1.5rem" }}
                    textAlign="center"
                >
                    RICHA'S PROCESS{width > 600 && <br />}
                    {width < 600 && " "}INCLUDES SIX STEPS:
                </GradientText>
                }

                {width < 600 && mobileFlipperImages && (
                    <div style={{ marginBottom: "4rem" }}>
                        <ImageSlider images={mobileFlipperImages} />

                    </div>
                )}

                <div className="contact-sections" style={{
                    width: "90%",
                    margin: "0 auto",
                    // opacity: width < 600 && isOpen && 0.2 
                }}>
                    <div className="contact-sections-left"
                        style={{
                            // height: width < 600 && "45rem",
                            padding: 0,
                            marginLeft: width > 900 && "10rem",
                            width: width < 600 && "100%",
                            flex: width < 600 ? 1 : 0.6,
                            textAlign: width < 600 ? "center" : "left",
                            alignItems: width < 600 && "center"
                        }}>
                        <AnimatePresence mode="wait">
                            {leftSide}
                        </AnimatePresence>
                    </div>

                    <div className="contact-sections-right" style={{ display: width < 600 && "none", flex: 0.8, padding: 0, marginRight: 0 }}>
                        <AnimatedContent
                            distance={0}
                            direction="horizontal"
                            reverse={false}
                            config={{ tension: 60, friction: 20 }}
                            initialOpacity={0.2}
                            animateOpacity
                            scale={0}
                            threshold={0.2}
                            delay={50}
                        >
                            <TiltedCard
                                showTooltip={false}
                                scaleOnHover={1.1}
                                imageSrc={titledCardImg1}
                                imageWidth={"100%"}
                                right={"10%"}
                                top={0}

                            />
                        </AnimatedContent>
                        <AnimatedContent
                            distance={0}
                            direction="horizontal"
                            reverse={false}
                            config={{ tension: 60, friction: 20 }}
                            initialOpacity={0.2}
                            animateOpacity
                            scale={0}
                            threshold={0.2}
                            delay={100}
                        >
                            <TiltedCard
                                showTooltip={false}
                                scaleOnHover={1.1}
                                imageSrc={titledCardImg2}
                                imageWidth={"100%"}
                                top={"-8rem"}
                                left={"-20rem"}
                            />
                        </AnimatedContent>
                    </div>


                </div>
            </AnimatedContent>
            {width < 600 && (
                <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column" }}>
                    <img src={titledCardImg2} />
                </div>
            )
            }
        </>
    );

};