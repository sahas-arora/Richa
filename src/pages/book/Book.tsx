import { BookHeader } from "./BookHeader";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro.png";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import richa_cutout_dc from "../../assets/images/book/intro/richa_cutout_updated.png";
import { HoveredButton } from "../../components/HoveredButton";


export const Book = () => {
    return (
        <div className="book-container">
            <BookHeader />
            <div className="campaigns-container-intro-info-container">
                <div className="campaigns-container-intro-info-container-p1">
                    <GradientText
                        animationSpeed={2}
                        style={{ margin: "5rem auto" }}
                    >
                        DIGITAL CAMPAIGN
                    </GradientText>
                    <GradientText
                        style={{ margin: "-4.5rem auto 0 auto" }}

                        animationSpeed={2}
                    >
                        BY RICHA GOYAL SIKRI
                    </GradientText>
                    <ScrollReveal
                        baseOpacity={0.1}
                        enableBlur={true}
                        baseRotation={0}
                        blurStrength={4}
                    >
                        Richa Goyal Sikri is a digital storyteller with a sharp marketing
                        acumen and a deep-rooted passion for the gem and jewellery industry.
                        Armed with a Bachelor's degree in Commerce, an MBA, and specialized
                        training from the Gemological Institute of America (GIA), she combines
                        business strategy with captivating storytelling to craft impactful
                        digital campaigns.
                    </ScrollReveal>

                </div>
                <AnimatedContent
                    className="campaigns-container-intro-info-container-p2"
                    config={{
                        tension: 40,
                        friction: 25
                    }}
                >
                    <img src={richa_cutout_dc} className="campaigns-container-intro-info-container-p2-img" />
                </AnimatedContent>
            </div>
            <MediaCoverage />

            <AnimatedContent className="book-container-outro-container">
                <img src={book_outro} className="book-container-outro-container-img" />
                <div style={{ height: "6rem" }}>
                    <HoveredButton
                        borderHeight="2.5rem"
                        borderWidth="10vw"
                        borderRadius="1rem"
                        textStyle={{
                            fontSize: "2rem", color: "#C9B083",
                        }} text={"BUY NOW"} customStyle={{
                            position: "absolute",
                            backgroundColor: "transparent",
                            top: "0%",
                            fontSize: "2rem",
                            width: "100%",
                            color: "#C9B083"
                        }}
                    />

                </div>
            </AnimatedContent>
        </div>
    )
}