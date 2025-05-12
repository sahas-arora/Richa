import BookHeader from "./BookHeader";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro_updated.png";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import richa_cutout_dc from "../../assets/images/book/intro/richa_cutout_updated.png";
import { HoveredButton } from "../../components/HoveredButton";


export const Book = () => {


    return (
        <div className="campaigns-container">
            <BookHeader />
            <div style={{ height: "0vh" }} />
            <AnimatedContent delay={0} className="campaigns-container-intro-info-container">
                <div className="campaigns-container-intro-info-container-p1" style={{}} >
                    <GradientText
                        animationSpeed={2}
                        // style={{ margin: "5.5rem auto 0 auto" }}
                        style={{ padding: "0 auto", margin: "0 auto", letterSpacing: "0.1rem", zIndex: 100 }}
                    >
                        NO STONE UNTURNED:
                    </GradientText>
                    <GradientText
                        style={{ margin: "0 auto", paddingTop: "1rem", letterSpacing: "0.1rem" }}
                        // style={{ margin: "0 auto" }}
                        animationSpeed={2}
                    >
                        THE HUNT FOR AFRICAN GEMS
                    </GradientText>
                    <ScrollReveal
                        baseOpacity={0.1}
                        enableBlur={true}
                        baseRotation={0}
                        blurStrength={4}
                        textClassName="campaigns-richa--p"
                        textMargin="2rem 0"
                        textStyle={{ width: "100%" }}
                    >
                        Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen and a deep-rooted passion for the gem and jewelry industry. Armed with a Bachelor’s degree in Commerce, an MBA, and specialized training from the Gemological Institute of America (GIA), she combines business strategy with captivating storytelling to craft impactful digital campaigns.
                    </ScrollReveal>

                </div>
                <AnimatedContent
                    className="campaigns-container-intro-info-container-p2 book-richa-cutout"
                    config={{
                        tension: 40,
                        friction: 25
                    }}
                    delay={0}
                >
                    <img src={richa_cutout_dc} style={{ width: "24vw", height: "65vh", bottom: "-3%" }} className="campaigns-container-intro-info-container-p2-img" />
                </AnimatedContent>
            </AnimatedContent>

            <MediaCoverage />

            <AnimatedContent className="book-container-outro-container">
                <img src={book_outro} className="book-container-outro-container-img" />
            </AnimatedContent>

            <div style={{ width: "90%", margin: "1rem auto 5rem auto", display: "flex", justifyContent: "flex-start", minHeight: "8vh", borderBottom: "1px solid #808080" }}>

                <div style={{
                    marginBottom: "2rem",
                    height: "4rem"
                }}>
                    <HoveredButton buttonStyle={{ marginTop: "2rem" }} borderRadius="1rem" text="BUY NOW" customStyle={{ fontSize: "1.5rem", color: "#C9B083" }} borderHeight="4vh" borderWidth="10vw" textStyle={{ fontSize: "1.5rem", color: "#C9B083", marginBottom: "2rem" }} />

                </div>

            </div>
        </div>
    )
}