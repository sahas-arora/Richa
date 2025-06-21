// import BookHeader from "./BookHeader";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro_updated.png";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import book_reveal from "../../assets/images/book/intro/book_reveal.png";
import { HoveredButton } from "../../components/HoveredButton";

export const Book = () => {

    return (
        <div className="campaigns-container">
            {/* <BookHeader /> */}
            <div className="profile--richaDesc">
                <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
                    <ScrollReveal
                        baseOpacity={0.1}
                        enableBlur={true}
                        baseRotation={0}
                        blurStrength={4}
                        textClassName="campaigns-richa--p"
                        // addMargin="0rem 0 10rem 0"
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
                        No Stone Unturned is a poignant collection of true stories from across Africa that spotlight the strength, dignity, and courage of individuals facing unimaginable odds. Through in-depth travel and field reporting, Richa Goyal Sikri brings forward narratives that challenge stereotypes—of poverty, conflict, and despair—offering instead tales of resilience, love, and unshakable human spirit. Whether it's a young woman overcoming gender violence, a community rebuilding after loss, or activists fighting for justice, each story is a testament to hope in the face of adversity. Told with empathy and honesty, this book invites readers to see Africa through a more compassionate, nuanced lens.
                    </ScrollReveal>
                    <div className="profile--richaDesc--img">
                        <img src={book_reveal} className="img1"
                            style={{
                                filter: "brightness(30%)"
                            }}
                        />
                    </div>
                </div>
            </div>

            <MediaCoverage />

            <div className="profile--richaDesc" style={{ marginTop: "4rem" }}>
                <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000, paddingTop: "5rem" }}>

                    <div className="profile--richaDesc--img">
                        <img src={book_outro} className="img1"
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
                        window.open("https://www.amazon.in/No-Stone-Unturned-African-Stories-ebook/dp/B0D4FBMD11");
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