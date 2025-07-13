import BookHeader from "./BookHeader";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro_updated.png";
import book_outro_mobile from "../../assets/images/book/intro/book_outro_mobile.png";
import GradientText from "../../components/GradientText";
import book_reveal from "../../assets/images/book/intro/book_reveal.png";
import { HoveredButton } from "../../components/HoveredButton";
import TiltedCard from "../../components/TiltedCard";
import shop_book_1 from "../../assets/images/book/shop_book_1.png";
import shop_book_2 from "../../assets/images/book/shop_book_2.png";
import AnimatedContent from "../../components/AnimatedContent";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { useState } from "react";
import { vendorData } from "../../data/shopBook";
import { AnimatePresence, motion } from "framer-motion";
import { MobileImgOnText } from "../../components/mobile/MobileImgOnText";
import { SplitText } from "../../components/SplitText";


export const Book = () => {

    const { width } = useWindowDimensions();
    const [selectedCountry, setSelectedCountry] = useState('Singapore');
    const [isOpen, setIsOpen] = useState(false);



    return (
        <div className="campaigns-container">
            <BookHeader />
            {width < 600 &&
                <SplitText text="THE BOOK" className="profile--heading-container-text" />
            }
            <MobileImgOnText
                id={"book-reveal-text"}
                img={book_reveal}
                brightness
                brightnessValue="30%"
                imgHeight="60rem"
                heading={<>
                    NO STONE UNTURNED:
                    <br />
                    THE HUNT FOR AFRICAN GEMS
                </>}
                text={width > 600 ? "No Stone Unturned is a poignant collection of true stories from across Africa that spotlight the strength, dignity, and courage of individuals facing unimaginable odds. Through in-depth travel and field reporting, Richa Goyal Sikri brings forward narratives that challenge stereotypes—of poverty, conflict, and despair—offering instead tales of resilience, love, and unshakable human spirit. Whether it's a young woman overcoming gender violence, a community rebuilding after loss, or activists fighting for justice, each story is a testament to hope in the face of adversity. Told with empathy and honesty, this book invites readers to see Africa through a more compassionate, nuanced lens." :
                    <>
                        <p>
                            No Stone Unturned is a poignant collection of true stories from across Africa that spotlight the strength, dignity, and courage of individuals facing unimaginable odds. Through in-depth travel and field reporting, Richa Goyal Sikri brings forward narratives that challenge stereotypes—of poverty, conflict, and despair—offering instead tales of resilience, love, and unshakable human spirit.
                        </p>
                        <p>
                            Whether it's a young woman overcoming gender violence, a community rebuilding after loss, or activists fighting for justice, each story is a testament to hope in the face of adversity. Told with empathy and honesty, this book invites readers to see Africa through a more compassionate, nuanced lens.                        </p>
                    </>
                }
            />
            <MediaCoverage />


            <AnimatedContent
                initialOpacity={0}
                distance={10}
                delay={0}
                direction="vertical"
                reverse={false}
                config={{ tension: 80, friction: 30 }}
                animateOpacity
                scale={1}
                threshold={0.2}
                className="shop-book-container"
            >
                <GradientText
                    animationSpeed={2}
                    className="profile--researchTitle"
                    style={{ margin: "3rem auto 3rem auto" }}
                >
                    SHOP THE BOOK
                </GradientText>

                <div className="book-nav-wrapper-2"
                    onMouseEnter={() => setIsOpen(true)}
                    onMouseLeave={() => setIsOpen(false)}
                    style={{
                        position: "relative",
                        width: "20rem",
                        // height: "4.5rem"
                    }}>
                    <div className="book-nav-text-container"
                    >
                        <div className="book-nav-text-wrapper"
                            style={{
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: !isOpen ? "center" : "space-around",
                                position: isOpen ? "absolute" : "inherit",
                                width: "100%",
                                top: "0%",
                                padding: isOpen && width < 600 && "1rem"
                            }}>
                            {!isOpen
                                ?
                                <h2>{selectedCountry}</h2>
                                :
                                Object.
                                    keys(vendorData)
                                    .map((country, index) => (
                                        <h2 onClick={() => {
                                            setSelectedCountry(country);
                                            setIsOpen(false);
                                        }} key={index}
                                            style={{ fontFamily: selectedCountry === country && "AzSBold", }}
                                        >
                                            {country}
                                        </h2>
                                    ))
                            }

                        </div>
                        {/* <svg style={{
                            display: "none"
                        }}></svg> */}
                    </div>
                </div>

                {isOpen && <div style={{ height: "3.8rem" }} />}


                <div className="contact-sections" style={{
                    width: "90%",
                    // opacity: width < 600 && isOpen && 0.2 
                }}>
                    <div className="contact-sections-left"
                        style={{
                            justifyContent: vendorData[selectedCountry].length > 2 ? "space-between" : width < 600 ? "center" : "flex-start",
                            alignItems: "flex-start",
                            flex: width < 600 && 1,
                            padding: "5rem 0",
                            width: width < 600 && "100%"
                        }}>
                        <AnimatePresence mode="wait">
                            {vendorData[selectedCountry]?.map(vendor => (
                                <motion.div
                                    key={vendor.name}
                                    className="vendor-tile"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.4, ease: "easeOut" }}
                                >
                                    <img src={vendor.icon} alt={vendor.name} style={{ marginLeft: vendor.name === "GemA" ? "-1.5rem" : vendor.name === "Waterstones" ? "-1.5rem" : "unset", scale: vendor.name === "Waterstones" ? "0.8" : "1" }} />
                                    <HoveredButton
                                        onClick={() => {
                                            window.open(vendor.link);
                                            window.scrollTo({
                                                top: 0,
                                                behavior: "instant",
                                            });
                                        }}
                                        text="SHOP NOW"
                                        borderWidth="14rem"
                                        borderHeight="3rem"
                                        buttonStyle={{
                                            flex: 0.5,
                                            marginLeft: width < 600 && vendor.name === "GemA" ? "1rem" : width < 600 && vendor.name === "Waterstones" ? "0.75rem" : "unset"
                                        }}
                                        alignContent="center"
                                        initialTextPosition={width < 600 ? "center" : "left"}
                                        textStyle={{
                                            fontSize: "1.2rem",
                                            color: "#C9B083",
                                            height: "3rem",
                                        }}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    <div className="contact-sections-right" style={{ display: width < 600 && "none", flex: 0.6, padding: 0, marginRight: 0, }}>
                        <AnimatedContent
                            distance={0}
                            direction="horizontal"
                            reverse={false}
                            config={{ tension: 60, friction: 20 }}
                            initialOpacity={0.2}
                            animateOpacity
                            scale={0}
                            threshold={0.2}
                            delay={50}
                            className="tilted-card-img-1"

                        >
                            <TiltedCard
                                showTooltip={false}
                                scaleOnHover={1.1}
                                imageSrc={shop_book_1}
                                imageWidth={"100%"}
                                right={"100%"}
                                zIndex={1}
                            />
                        </AnimatedContent>
                        <AnimatedContent
                            distance={0}
                            direction="horizontal"
                            reverse={false}
                            config={{ tension: 60, friction: 20 }}
                            initialOpacity={0.2}
                            animateOpacity
                            scale={0}
                            threshold={0.2}
                            delay={100}
                            className="tilted-card-img-2"
                        >
                            <TiltedCard
                                showTooltip={false}
                                scaleOnHover={1.1}
                                imageSrc={shop_book_2}
                                imageWidth={"100%"}
                                top={"-4rem"}
                                left={"-30rem"}
                                zIndex={2}
                            />
                        </AnimatedContent>
                    </div>



                </div>
            </AnimatedContent>


            {width > 600 && <div className="profile--richaDesc" style={{ marginTop: "3rem" }}>
                <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>

                    <div className="profile--richaDesc--img">
                        <img src={book_outro} className="img1"

                        />
                    </div>
                </div>
            </div>
            }
            {width < 600 && (
                <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column", gap: "3rem" }}>
                    <img src={book_outro_mobile} />
                </div>
            )
            }


            {/* <div style={{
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
            </div> */}
        </div>
    )
}