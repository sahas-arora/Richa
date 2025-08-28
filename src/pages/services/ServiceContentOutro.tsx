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

import unheated_rubies from "../../assets/images/services/creativeWritingSubcontent/articles/unheated_rubies.png";
import no_stone_unturned from "../../assets/images/services/creativeWritingSubcontent/articles/no_stone_unturned.png";
import kv_series from "../../assets/images/services/creativeWritingSubcontent/articles/kv_series.png";
import colored_gems from "../../assets/images/services/creativeWritingSubcontent/articles/colored_gems.png";

import science_gemstone_cutting from "../../assets/images/services/pne/articles/pne_1.png";
import indian_jewellery_culture from "../../assets/images/services/pne/articles/pne_2.png";
import exploring_gem_mining from "../../assets/images/services/pne/articles/pne_3.png";
import gems_ancient_origins from "../../assets/images/services/pne/articles/pne_4.png";
import YouTubeIcon from "../../assets/images/icons/youtube";

// import gemGenève_1 from "../../assets/images/services/campaigns/insta/GemGenève_1.jpeg";
import gemGenève_2 from "../../assets/images/services/campaigns/insta/GemGenève_2.jpeg";
import kvGems from "../../assets/images/services/campaigns/insta/kv_gems.jpeg";
import astaGuru from "../../assets/images/services/campaigns/insta/astaGuru.jpeg";
import bangkok_gems from "../../assets/images/services/campaigns/insta/bangkok_gems_jewellery_show.jpeg";
import islamic_art from "../../assets/images/services/campaigns/insta/museum_of_islamic_art.jpeg"
import rapnet_rapaport from "../../assets/images/services/campaigns/insta/rapnet_rapaport.jpeg"

const servicesArticles = [
    {
        id: 1,
        name: "Digital Campaigns",
        articles: [
            {
                id: "GemGenève_1",
                publisher: "GemGenève",
                link: "https://www.instagram.com/reel/DJj4rXePvB6/?igsh=enZweHRicXh4MGY3",
                label: "Minaudière by Van Cleef & Arpels",
                img: gemGenève_2
            },
            {
                id: "rapaport_insta",
                publisher: "Rapaport",
                link: "https://www.instagram.com/reel/DIjWm6evaYf/?igsh=dXA2aXdlZjMwZnJk",
                label: "Exclusive Interview with Martin Rapaport",
                img: rapnet_rapaport
            },
            {
                id: "museum_of_islamic_art",
                publisher: "Museum of Islamic Art",
                link: "https://www.instagram.com/reel/DH1CJERPY6_/?igsh=MTczNzkzb3Fnazljcg%3D%3D",
                label: "Maharaja of Patiala - Maharaja Sir Bhupinder Singh's collection",
                img: islamic_art
            },
            {
                id: "astaGuru",
                publisher: "AstaGuru Auction House",
                link: "https://www.instagram.com/reel/DBOiG_evmEf/?igsh=N2R4d3o0c3pmMzU4",
                label: "An Auction Preview",
                img: astaGuru
            },
            {
                id: "kv_gems",
                publisher: "KV Gems",
                link: "https://www.instagram.com/reel/DAP7sNcPXym/?igsh=OXdzeHFlOWZvZ2Zs",
                label: "Cobalt Blue Spinel from Vietnam",
                img: kvGems
            },
            {
                id: "brazil_emeralds",
                publisher: "GemGenève",
                link: "https://www.instagram.com/reel/C6vNQWRI867/?igsh=MTloa3E3N3ZlZTdjcA%3D%3D",
                label: "Emeralds from Brazil",
                img: gemGenève_2
            },
            {
                id: "bk_gems_jewelry",
                publisher: "Bangkok Gems & Jewelry Fair",
                link: "https://www.instagram.com/reel/C3sqfpLRn8x/?igsh=eXN2dWpvaDNrbmsx",
                label: "Bangkok Gems & Jewelry Show",
                img: bangkok_gems
            },
        ]
    },
    {
        id: 3,
        name: "Creative Writing",
        articles: [
            {
                id: "",
                publisher: "KVGems",
                label: "Series of articles written for the website of the gem specialist KV Gems",
                link: "https://www.kvgems.com/the-quiet-artistry-of-cut-inside-the-world-of-kv-gems/",
                img: kv_series
            },
            {
                id: "",
                publisher: "KVGems",
                label: "Are unheated rubies worth the premium?",
                link: "https://www.kvgems.com/are-unheated-rubies-worth-the-premium/",
                img: unheated_rubies
            },
            {
                id: "no_stone_unturned",
                publisher: "GEMFIELDS",
                label: "New book explores real-life gemstone adventures",
                link: "https://gemfields.com/journals/new-book-explores-real-life-african-gem-adventures-from-the-past-60-years/",
                img: no_stone_unturned
            },
            {
                id: "colored_gems",
                publisher: "Rapaport Magazine",
                label: "Colored gem stones",
                link: "https://rapaport.com/magazine-article/why-its-a-buyers-market-for-diamonds-and-colored-gems/",
                img: colored_gems
            }
        ]
    },
    {
        id: 5,
        name: "Panels & Speaking Engagements",
        articles: [
            {
                id: "science_gemstone_cutting",
                publisher: "GemGenève",
                label: "The Art and Science of Gemstone Cutting",
                link: "https://digital.gemgeneve.com/contenus/the-art-and-science-of-gemstone-cutting/",
                img: science_gemstone_cutting
            },
            {
                id: "indian_jewellery_culture",
                publisher: "GemGenève",
                label: "Indian Jewellery Culture",
                link: "https://digital.gemgeneve.com/contenus/indian-jewellery-culture-special-focus-on-polki-kundan-jewellery-2/",
                img: indian_jewellery_culture
            },
            {
                id: "exploring_gem_mining",
                publisher: "GemGenève",
                label: "Exploring Gem Mining",
                link: "https://digital.gemgeneve.com/contenus/exploring-gemstone-mining-sri-lanka-and-zambia/",
                img: exploring_gem_mining
            },
            {
                id: "gems_ancient_origins",
                publisher: "GemGenève",
                label: "Gems and Gemmology: ancient origins and tales from the East",
                link: "https://digital.gemgeneve.com/contenus/gems-and-gemmology-ancient-origins-and-tales-from-the-east/",
                img: gems_ancient_origins
            }
        ]
    }
]

export const ServiceOutroContent = ({ titledCardImg1, titledCardImg2, leftSide, mobileFlipperImages, serviceId }: { titledCardImg1: string; titledCardImg2: string, leftSide: ReactNode; mobileFlipperImages?: string[]; serviceId?: number }): ReactNode => {
    const { width } = useWindowDimensions();

    const currentServiceArticles = servicesArticles.filter((category) => serviceId === category.id);
    const navigate = useNavigate();


    const renderArticles = useMemo(() => {
        if (!serviceId) return;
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
                {serviceId === 3 ? "Her portfolio of creative writing assignments includes:" : serviceId === 5 ? "Explore her panels and speaking engagements" : "Exlpore Richa's digital campaigns"}
            </GradientText>
            <div className="media-coverage-articles-container" style={{ marginTop: "2rem" }}>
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
                                    <ArticleColumn article={article} key={index} buttonText={serviceId === 1 ? "Explore More" : "Read More"} />
                                </motion.div>
                            )
                        })}
                    </div>
                </AnimatedContent>
            </div>
            {
                serviceId === 3 && <div
                    style={{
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
                        borderHeight="4vh"
                        borderWidth="14rem"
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
                            {serviceId !== 2 && (
                                <div style={{ marginTop: width > 600 ? "3rem" : "0rem", gap: "2rem", marginBottom: width > 600 ? "0rem" : "2rem" }}>
                                    <a href="https://www.instagram.com/richagoyalsikri/?hl=en" target="_blank" rel="noopener noreferrer">
                                        <InstaIcon fill={"#cccccc"} />
                                    </a>
                                    <a style={{ marginLeft: "1rem" }} href="https://www.linkedin.com/in/richa-goyal-sikri-172679191/?originalSubdomain=sg" target="_blank" rel="noopener noreferrer">
                                        <LinkedinIcon fill={"#cccccc"} />
                                    </a>
                                    <a style={{ marginLeft: "1rem" }} href="https://www.youtube.com/@richagoyalsikri" target="_blank" rel="noopener noreferrer">
                                        <YouTubeIcon fill={"#cccccc"} />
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
            {(serviceId === 3 || serviceId === 1) && renderArticles}

        </>
    );
};