import { useMemo } from "react"
import { services } from "../../data/services";
import { HoveredButton } from "../../components/HoveredButton";
import AnimatedContent from "../../components/AnimatedContent";
import ScrollReveal from "../../components/ScrollReveal";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../../assets/images/services/creativeWritingSubContent/*.png",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab]);

    const renderServiceData = useMemo(() => {
        if (!currentService) return;

        if (currentService.name === "Creative Writing") {
            return (
                <AnimatedContent className="creative-writing-section">
                    <AnimatedContent className="service-content-intro-text-container">
                        <h2>{currentService.name.toUpperCase()}</h2>
                        <ScrollReveal textMargin="0" textClassName="service-content-intro-text-container-text">
                            {currentService.text}
                        </ScrollReveal>

                        <div style={{
                            marginBottom: "2rem",
                            height: "4rem",
                            width: "15%",
                        }}>
                            <HoveredButton
                                buttonStyle={{ marginTop: "2rem" }}
                                borderRadius="1rem"
                                text="LET'S COLLABORATE"
                                customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                                borderHeight="4vh"
                                borderWidth="10.5vw"
                                textStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                            />
                        </div>
                    </AnimatedContent>

                    <div style={{ height: "55vh", width: "100vw", display: "flex", justifyContent: "space-between", margin: "0 auto", border: "1px solid red" }}>
                        {images.map((_, index) => (
                            <AnimatedContent
                                className="cw-image"
                                distance={0}
                                direction="horizontal"
                                reverse={false}
                                config={{ tension: 60, friction: 20 }}
                                initialOpacity={0.2}
                                animateOpacity
                                scale={0}
                                threshold={0.2}
                                delay={index * 50}
                                key={index}
                            >
                                <img
                                    src={images[index]}
                                    style={{
                                        width: index === 2 ? "90%" : index === 1 ? "80%" : "100%",
                                        height: index === 2 ? "70%" : "100%",
                                    }}
                                />
                            </AnimatedContent>
                        ))}
                    </div>

                    <div
                        className="profile--journey-container"
                        style={{
                            overflow: "visible",
                            backgroundImage: `url(${currentService.backgroundImage})`,
                            height: "110vh",
                            marginTop: "-10rem",
                            backgroundRepeat: "no-repeat",
                            backgroundPositionY: -140,
                            backgroundSize: "cover",
                            width: '100vw',
                        }}
                    />
                </AnimatedContent>
            );
        } else {
            return (
                <div
                    className="profile--journey-container--without-initial-gradient"
                    style={{
                        backgroundRepeat: "no-repeat",
                        alignContent: "end",
                        zIndex: currentService.name === "Creative Writing" ? 0 : 200,
                        overflow: "visible",
                        backgroundImage: `url(${currentService.backgroundImage})`,
                        height: currentService.name === "Digital Campaigns" ? "140vh" : "125vh",
                        marginTop: "2rem",
                        backgroundPositionY: currentService.name === "Articles" ? 100 : 100,
                        backgroundSize: "cover",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                    }}
                >
                    <AnimatedContent className="service-content-intro-text-container">
                        <h2>{currentService.name.toUpperCase()}</h2>
                        <ScrollReveal
                            containerClassName="service-content-intro-text-container-text"
                            textMargin="0"
                            textClassName="service-content-intro-text-container-text"
                        >
                            {currentService.text}
                        </ScrollReveal>

                        <div style={{
                            marginBottom: "2rem",
                            height: "4rem",
                            width: "15%",
                        }}>
                            <HoveredButton
                                buttonStyle={{ marginTop: "2rem" }}
                                borderRadius="1rem"
                                text="LET'S COLLABORATE"
                                customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                                borderHeight="4vh"
                                borderWidth="10.5vw"
                                textStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                            />
                        </div>
                    </AnimatedContent>
                    {currentService.subContent}

                </div>
            );
        }
    }, [currentService]);

    return (
        <div className="service-content-container">
            {renderServiceData}
            {(currentService.name !== "Masterclasses") ? (
                <div style={{ minHeight: currentService.name === "Creative Writing" && "20vh" }} className="push-footer-down"></div>
            ) : null}
        </div>
    );
};