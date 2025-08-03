// import { useNavigate } from "react-router-dom"
import GradientText from "../../components/GradientText"
// import { HoveredButton } from "../../components/HoveredButton"
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { ReactNode, useCallback } from "react";
import ScrollReveal from "../../components/ScrollReveal";

export const OutroLeftContent = ({
    serviceId,
    heading,
    // buttonHeading = "GET IN TOUCH", 
    lastParaText }: { serviceId?: number; heading?: string | ReactNode; buttonHeading?: string; lastParaText?: string | ReactNode; }) => {
    const { width } = useWindowDimensions();
    // const navigate = useNavigate();
    // const bHeading = buttonHeading;

    const triggerScroll = useCallback(() => {
        const image = document.getElementById('GEMFIELDSImage');
        if (image) {
            image.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }, []);

    return (
        <div className="process-text">
            {heading && <GradientText
                className="process-text-heading"
                style={{
                    margin: width < 600 && "0 auto",
                    textAlign: width > 600 ? "left" : "center"
                }}
            >
                {heading}
            </GradientText>
            }

            <ScrollReveal containerClassName="services-last-para-scroll" textStyle={{ textAlign: "justify", marginTop: serviceId === 3 && width > 600 && "-1rem" }} blurStrength={0}>
                {lastParaText}
                {serviceId === 3 &&
                    <ul style={{ listStyle: "revert" }}>
                        A few examples of Richa's work include:
                        <li> No Stone Unturned: the hunt for African gems - book commissioned by GEMFIELDS</li>
                        <li> Blog on coloured gems for RapNet Trading (Rapaport)</li>
                        <li> Brochure for ZOYA Jewels (The TATA Group)</li>
                        <li> Series of educational web articles for gem specialist KV Gems</li>
                    </ul>}
            </ScrollReveal>

            {serviceId === 3 &&
                <p style={{ cursor: "pointer", color: "#C9B083" }} onClick={triggerScroll}>
                    Photo: GEMFIELDS
                </p>
            }



            {/* <div style={{ width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center" }}>
                <HoveredButton
                    onClick={() => {
                        if (buttonHeading === "THE BOOK") {
                            navigate("/book");
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            });
                            return;
                        }
                        else {
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                            return navigate("/contact")

                        }
                    }}
                    text={`${buttonHeading}`}
                    borderWidth="14rem"
                    borderHeight="3rem"
                    initialTextPosition={width > 600 ? "left" : "center"}
                    customStyle={{ backgroundColor: "transparent", color: "#C9B083" }}
                    textStyle={{ color: "#C9B083" }}
                    buttonStyle={{
                        fontSize: width < 600 ? "1.2rem" : "1.5rem",
                        marginTop: "2rem",
                        textAlign: "center",
                        alignSelf: "center",
                    }}
                />

            </div> */}
        </div>
    )
}