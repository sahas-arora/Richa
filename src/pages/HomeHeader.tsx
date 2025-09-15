import AnimatedContent from "../components/AnimatedContent";
import useWindowDimensions from "../hooks/useWindowDimensions";

const HomeHeader = ({ isSplash = false }) => {
    const { width } = useWindowDimensions();

    if (width < 600) return null;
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
                                toScale={1.3}
                                className="header-colour-1"

                            >
                                RICHA GOYAL SIKRI
                            </AnimatedContent>
                        </h1>
                        <div className="overlay"></div>
                    </>
                ) : (
                    <h1>
                        <AnimatedContent
                            distance={0}
                            config={{ tension: 90, friction: 20 }}
                            initialOpacity={1}
                            // come back to original scale when spalsh screen is removed
                            scale={1.3}
                            toScale={1}
                            className="header-colour-1"

                        >
                            RICHA GOYAL SIKRI
                        </AnimatedContent>
                    </h1>
                )}
            </div>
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
                    Writer, Journalist, Gemologist, <br /> Author, Digital Storyteller
                </AnimatedContent>
            </p>
            <p
                className="intro-container-sub-heading-sub"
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
                    delay={500}
                    className="header-colour-3"
                >
                    Specialising in Gemstones, Diamonds, Vintage
                    <br />
                    and Contemporary Jewellery.
                </AnimatedContent>
            </p>
        </div>
    );
};

export default HomeHeader;
