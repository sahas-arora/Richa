import { useNavigate } from "react-router-dom"
import GradientText from "../../components/GradientText"
import { HoveredButton } from "../../components/HoveredButton"
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { ReactNode } from "react";
import ScrollReveal from "../../components/ScrollReveal";

export const OutroLeftContent = ({ heading, buttonHeading = "GET IN TOUCH", lastParaText }: { heading: string | ReactNode; buttonHeading?: string; lastParaText?: string | ReactNode }) => {
    const { width } = useWindowDimensions();
    const navigate = useNavigate();
    return (
        <div className="process-text">
            <GradientText
                className="process-text-heading"
                style={{
                    margin: width < 600 && "0 auto",
                    textAlign: width > 600 ? "left" : "center"
                }}
            >
                {heading}
            </GradientText>

            <ScrollReveal textStyle={{ textAlign: "justify" }} blurStrength={0}>
                {lastParaText}
            </ScrollReveal>

            <div style={{ width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center" }}>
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

            </div>
        </div>
    )
}