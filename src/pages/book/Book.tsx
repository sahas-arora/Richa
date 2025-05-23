import BookHeader from "./BookHeader";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro_updated.png";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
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

            <MediaCoverage />

            <div className="profile--richaDesc">
                <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000, paddingTop: "5rem" }}>

                    <div className="profile--richaDesc--img">
                        <img src={book_outro} className="img2"
                            style={{
                            }}
                        />
                    </div>
                </div>
            </div>


            <div style={{
                width: "90%",
                margin: "1rem auto",
                paddingBottom: "1rem",
                display: "flex",
                justifyContent: "flex-start",
                borderBottom: "1px solid #808080"
            }}>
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
                    }}
                />
            </div>
        </div>
    )
}