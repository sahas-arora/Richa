import { AnimatePresence } from "framer-motion";
import AnimatedContent from "../../components/AnimatedContent";
import TiltedCard from "../../components/TiltedCard";
import { ReactNode, useMemo } from "react";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import ImageCarousel from "../../components/mobile/Carousal";
import GradientText from "../../components/GradientText";
import { motion } from "framer-motion";
import { ArticleColumn } from "../../components/ArticleColumn";
import { HoveredButton } from "../../components/HoveredButton";
import InstaIcon from "../../assets/images/icons/insta";
import LinkedinIcon from "../../assets/images/icons/linkedIn";
import { useNavigate } from "react-router-dom";

const servicesArticles = [
    {
        id: 3,
        name: "Creative Writing",
        articles: [
            {
                id: "",
                publisher: "Natural Diamond Council",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.naturaldiamonds.com/responsible/surat-an-agora-of-diamonds/",
                img: ""
            },
            {
                id: "",
                publisher: "Harper's Bazaar India",
                label: "Coloured gems for the world's leading trading platform, RapNet by the Rapaport Group",
                link: "https://rapaport.com/magazine-article/what-the-diamond-trade-can-learn-from-the-synthetic-gem-market/",
                img: ""
            },
            {
                id: "",
                publisher: "Rapaport Magazine",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.naturaldiamonds.com/responsible/surat-an-agora-of-diamonds/",
                img: ""
            },
            {
                id: "",
                publisher: "Blah",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://rapaport.com/magazine-article/reliving-the-past/",
                img: ""
            }
        ]
    },
    {
        id: 5,
        name: "Panels & Speaking Engagements",
        articles: [
            {
                id: "",
                publisher: "Natural Diamond Council",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.naturaldiamonds.com/responsible/surat-an-agora-of-diamonds/",
                img: ""
            },
            {
                id: "",
                publisher: "Harper's",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.naturaldiamonds.com/responsible/surat-an-agora-of-diamonds/",
                img: ""
            },
            {
                id: "",
                publisher: "Rapaport Magazine",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.naturaldiamonds.com/responsible/surat-an-agora-of-diamonds/",
                img: ""
            },
            {
                id: "",
                publisher: "Blah",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.naturaldiamonds.com/responsible/surat-an-agora-of-diamonds/",
                img: ""
            }
        ]
    }
]

export const ServiceOutroContent = ({ titledCardImg1, titledCardImg2, leftSide, mobileFlipperImages, serviceId }: { titledCardImg1: string; titledCardImg2: string, leftSide: ReactNode; mobileFlipperImages?: string[]; serviceId?: number }): ReactNode => {
    const { width } = useWindowDimensions();

    const currentServiceArticles = servicesArticles.filter((category) => serviceId === category.id);
    const navigate = useNavigate();


    const renderArticles = useMemo(() => {
        if (!serviceId || serviceId === 1) return;
        return <AnimatedContent

            className="services-articles-container"
            initialOpacity={0}
            distance={10}
            delay={0}
            direction="vertical"
            reverse={false}
            config={{ tension: 80, friction: 30 }}
            animateOpacity
            scale={1}
            threshold={0.2}
            extraStyles={{
                borderBottom: serviceId === 5 && "none"
            }}
        >
            <GradientText
                // className="profile--researchTitle"
                style={{ margin: width > 600 ? "1rem auto 3rem auto" : "3rem auto" }}
            >
                "Her portfolio of creative writing assignments includes:"
            </GradientText>
            <div className="media-coverage-articles-container">
                <AnimatedContent>
                    <div className="articles-row" style={{ marginTop: 0 }}>
                        {currentServiceArticles[0].articles.map((article, index) => {
                            return (
                                <motion.div
                                    key={article.id}
                                    className="article-column"
                                    initial={{ opacity: 0, y: 0 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.02, delay: 0.05 }}
                                    whileHover={{ translateY: "-1rem" }}
                                >
                                    <ArticleColumn article={article} key={index} />
                                </motion.div>
                            )
                        })}
                    </div>
                </AnimatedContent>
            </div>
            {
                serviceId === 3 && <div
                    style={{
                        width: "10vw",
                        cursor: "pointer",
                        margin: "3rem auto 1rem auto"
                    }}
                >
                    <HoveredButton onClick={() => {
                        navigate("/contact");
                        window.scrollTo({
                            top: 0,
                            behavior: "instant",
                        });
                    }}
                        borderRadius="1rem" text="GET IN TOUCH"
                        customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
                        borderHeight="4vh" borderWidth="14rem"
                        textStyle={{
                            fontSize: "1.2rem",
                            color: "#C9B083",
                            height: "4vh",
                            marginBottom: 0,
                        }}
                        initialTextPosition="center"
                    />
                </div>
            }

        </AnimatedContent >
    }, [currentServiceArticles, navigate, serviceId, width]);


    return (

        <>
            {serviceId === 5 && renderArticles}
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
                className="service-outro-container"
            >

                {width < 600 && mobileFlipperImages && (
                    <div style={{ marginBottom: "4rem" }}>
                        <ImageCarousel images={mobileFlipperImages} />
                    </div>
                )}

                <div className="contact-sections" style={{
                    width: "90%",
                    margin: "0 auto",
                    // opacity: width < 600 && isOpen && 0.2 
                }}>
                    <div className="contact-sections-left"
                        style={{
                            // height: width < 600 && "45rem",
                            padding: 0,
                            marginLeft: width > 900 && "10rem",
                            width: width < 600 && "100%",
                            flex: width < 600 ? 1 : 0.6,
                            textAlign: width < 600 ? "center" : "left",
                            alignItems: width < 600 && "center"
                        }}>
                        <AnimatePresence mode="wait">
                            {leftSide}
                            {serviceId === 1 && (
                                <div style={{ marginTop: "3rem", gap: "2rem" }}>
                                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                                        <InstaIcon fill={"#cccccc"} />
                                    </a>
                                    <a style={{ marginLeft: "1rem" }} href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                                        <LinkedinIcon fill={"#cccccc"} />
                                    </a>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>

                    <div className="contact-sections-right" style={{ display: width < 600 && "none", flex: 0.8, padding: 0, marginRight: 0 }}>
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
                        >
                            <TiltedCard
                                showTooltip={false}
                                scaleOnHover={1.1}
                                imageSrc={titledCardImg1}
                                imageWidth={"100%"}
                                right={"10%"}
                                top={0}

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
                        >
                            <TiltedCard
                                showTooltip={false}
                                scaleOnHover={1.1}
                                imageSrc={titledCardImg2}
                                imageWidth={"100%"}
                                top={"-8rem"}
                                left={"-5rem"}
                            />
                        </AnimatedContent>
                    </div>
                </div>
            </AnimatedContent>
            {width < 600 && (
                <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column" }}>
                    <img src={titledCardImg2} />
                </div>
            )
            }
            {serviceId === 3 && renderArticles}

        </>
    );
};