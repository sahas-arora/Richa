import { useMemo } from "react"
import { services } from "../../data/services";
import { HoveredButton } from "../../components/HoveredButton";
import AnimatedContent from "../../components/AnimatedContent";
import ScrollReveal from "../../components/ScrollReveal";
import { useNavigate } from "react-router-dom";
import { ContentWithBorder } from "../../components/ContentWithBorder";
import cw_1 from "../../assets/images/services/creativeWritingSubcontent/1.png";
import cw_2 from "../../assets/images/services/creativeWritingSubcontent/2.png";
import cw_3 from "../../assets/images/services/creativeWritingSubcontent/3.png";
import cw_4 from "../../assets/images/services/creativeWritingSubcontent/4.png";

const images = [cw_1, cw_2, cw_3, cw_4]

export const ServiceContent = ({ currentTab }: { currentTab: string }) => {
    const currentService = useMemo(() => services.filter(service => service.name === currentTab)[0], [currentTab]);
    const navigate = useNavigate();

    const objectPositionMap = useMemo(() => {
        return {
            "Digital Campaigns": "top",
            "Articles": "center",
            "Masterclasses": "bottom",
            "Panels And Speaking Engagements": "center"
        }[currentService.name]
    }, [currentService.name]);

    const renderServiceData = useMemo(() => {
        if (!currentService) return;

        return (
            <div className="profile--richaDesc" style={{ width: "100vw", zIndex: 1, marginBottom: "6rem" }}>
                <div className="profile--richaDesc--content-wrapper">
                    <ScrollReveal
                        baseOpacity={0.1}
                        enableBlur={true}
                        baseRotation={0}
                        blurStrength={4}
                        textClassName="campaigns-richa--p"
                        addMargin="10rem 0 15rem 0"
                        containerClassName="profile--richaDesc--content"
                    >
                        <h2 style={{
                            lineHeight: 1.2,
                            marginBottom: "2rem"
                        }} >
                            {currentService.name.toUpperCase()}
                        </h2>
                        {currentService.text}
                        <div style={{ width: "17rem" }}>
                            <HoveredButton
                                onClick={() => {
                                    navigate("/book");
                                    window.scrollTo({
                                        top: 0,
                                        behavior: "instant",
                                    });
                                }}
                                text="LET'S COLLABORATE"
                                borderWidth="17rem"
                                borderHeight="3rem"
                                textStyle={{
                                    fontSize: "1.2rem",
                                    color: "#C9B083",
                                    height: "3rem",
                                    alignItems: "center"
                                }}
                            />
                        </div>

                    </ScrollReveal>
                    {currentService.name !== "Creative Writing" ? (
                        <ContentWithBorder
                            borderHeight={"100vh"}
                            borderWidth={"95vw"}
                            disableBorder
                            style={{ margin: "0 auto" }}
                            borderRadius={"40px"}
                            borderColor="transparent"
                            className="profile--richaDesc--img">
                            <div className="img2"
                                style={{
                                    filter: "brightness(30%)",
                                    // width: "100%",
                                    // height: "100vh",
                                    backgroundImage: `url(${currentService.backgroundImage})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: objectPositionMap,
                                    // marginBottom: "4rem",
                                }}
                            />
                        </ContentWithBorder>)

                        :

                        (
                            <div style={{ height: "60vh" }}></div>
                        )}
                </div>
                {currentService.subContent}
                {currentService.name === "Creative Writing" && (
                    <div style={{ display: "flex", justifyContent: "center", margin: "-15rem auto 0 auto" }}>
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
                                        width: index === 0 && "30rem",
                                        // width: index === 2 && "90%" ,
                                        // height: "100%",
                                    }}
                                />
                            </AnimatedContent>
                        ))}

                    </div>)}
                {currentService.name === "Creative Writing" && (
                    <ContentWithBorder
                        borderHeight={"100vh"}
                        borderWidth={"95vw"}
                        disableBorder
                        style={{ margin: "-20rem auto 0 auto" }}
                        borderRadius={"40px"}
                        borderColor="transparent"
                        className="profile--richaDesc--img">
                        <div className="img2"
                            style={{
                                filter: "brightness(30%)",
                                // width: "100%",
                                // height: "100vh",
                                backgroundImage: `url(${currentService.backgroundImage})`,
                                backgroundSize: "cover",
                                backgroundPosition: objectPositionMap,
                                // marginBottom: "4rem",
                            }}
                        />
                    </ContentWithBorder>
                )}
            </div>

        );

    }, [currentService, navigate, objectPositionMap]);

    return (
        <div className="service-content-container">
            {renderServiceData}
        </div>
    );
};