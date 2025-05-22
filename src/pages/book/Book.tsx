import BookHeader from "./BookHeader";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro_updated.png";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import book_reveal from "../../assets/images/book/intro/book_reveal.png";
import { HoveredButton } from "../../components/HoveredButton";
import { useNavigate } from "react-router-dom";

export const Book = () => {

    const navigate = useNavigate();

    return (
        <div className="campaigns-container">
            <BookHeader />
            <div style={{ height: "0vh" }} />
            <div className="profile--richaDesc">
                <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
                    <ScrollReveal
                        baseOpacity={0.1}
                        enableBlur={true}
                        baseRotation={0}
                        blurStrength={4}
                        textClassName="campaigns-richa--p"
                        addMargin="0rem 0 15rem 0"
                        containerClassName="profile--richaDesc--content"
                    >
                        <GradientText style={{
                            lineHeight: 1.2,
                            marginBottom: "2rem"
                        }} animationSpeed={2} className="profile--richaEnthusiast">
                            NO STONE UNTURNED:
                            <br />
                            THE HUNT FOR AFRICAN GEMS
                        </GradientText>
                        Laterally, she began researching jewelry design history, enrolled in a
                        GIA course, documenting her bespoke experiences and learnings on
                        Instagram in 2017. Her efforts led to organic, content driven growth,
                        fetching high scores on social media audits, and a curated audience of
                        ~100,000 on Insta. Her style of education via storytelling garnered
                        interest, and engagement for content creation with key press and
                        industry stakeholders. Notable ones include, Gemfields, Robb Report,
                        Art Science Museum (Singapore), Rapaport magazine, Vogue, World
                        Emerald Symposium (Colombia), Natural Diamond Council.
                    </ScrollReveal>
                    <div className="profile--richaDesc--img">
                        <img src={book_reveal} className="img2"
                            style={{
                                filter: "brightness(30%)"
                            }}
                        />
                    </div>
                </div>
            </div>
            {/* <AnimatedContent delay={0} className="campaigns-container-intro-info-container">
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
            </AnimatedContent> */}

            <MediaCoverage />

            <AnimatedContent className="book-container-outro-container">
                <img src={book_outro} className="book-container-outro-container-img" />
            </AnimatedContent>

            <div style={{ width: "90%", margin: "1rem auto 5rem auto", display: "flex", justifyContent: "flex-start", minHeight: "8vh", borderBottom: "1px solid #808080" }}>
                <HoveredButton
                    onClick={() => {
                        navigate("/book");
                        window.scrollTo({
                            top: 0,
                            behavior: "instant",
                        });
                    }}
                    text="BUY NOW"
                    borderWidth="14rem"
                    borderHeight="3rem"
                    textStyle={{
                        fontSize: "1.2rem",
                        color: "#C9B083",
                        height: "3rem",
                        marginBottom: 0,
                    }}
                />
            </div>
        </div>
    )
}