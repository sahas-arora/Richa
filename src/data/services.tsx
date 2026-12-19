import cw_bg from "../assets/images/services/backgrounds/creativeWriting.png";

import { motion } from "framer-motion";

import digital_campaigns_img_1 from "../assets/images/services/campaigns/desktop/digital_campaigns_img_1.png";
import digital_campaigns_img_2 from "../assets/images/services/campaigns/desktop/digital_campaigns_img_2.png";

import digital_campaigns_img_1_mobile from "../assets/images/services/campaigns/mobile/digital_campaigns_img_1.png";
import digital_campaigns_img_2_mobile from "../assets/images/services/campaigns/mobile/digital_campaigns_img_2.png";

import masterclasses_img_1 from "../assets/images/services/masterclasses/desktop/masterclasses_img_1.png";
import masterclasses_img_2 from "../assets/images/services/masterclasses/desktop/masterclasses_img_2.png";

import masterclasses_img_1_mobile from "../assets/images/services/masterclasses/mobile/masterclasses_img_1.png";
import masterclasses_img_2_mobile from "../assets/images/services/masterclasses/mobile/masterclasses_img_2.png";

import masterclasses_img_1_outro from "../assets/images/services/masterclasses/service_masterclasses_outro_1.png"
import masterclasses_img_2_outro from "../assets/images/services/masterclasses/service_masterclasses_outro_2.png"

import pne_img_1 from "../assets/images/services/pne/desktop/pne_img_1.png";
import pne_img_2 from "../assets/images/services/pne/desktop/pne_img_2.png";

import pne_img_1_mobile from "../assets/images/services/pne/mobile/pne_img_1.png"
import pne_img_2_mobile from "../assets/images/services/pne/mobile/pne_img_2.png"

import pne_img_1_outro from "../assets/images/services/pne/outro/service_pne_outro_1.png";
import pne_img_2_outro from "../assets/images/services/pne/outro/service_pne_outro_2.png";

import cw_img_1 from "../assets/images/services/creativeWritingSubcontent/outro/service_creative_writing_outro_1.png";
import cw_img_2 from "../assets/images/services/creativeWritingSubcontent/outro/service_creative_writing_outro_2.png";

import cw_img_1_desktop from "../assets/images/services/creativeWritingSubcontent/cw_img_1.png";
import cw_img_2_desktop from "../assets/images/services/creativeWritingSubcontent/cw_img_2.png";

import cw_img_1_mobile from "../assets/images/services/creativeWritingSubcontent/mobile/cw_img_1.png";
import cw_img_2_mobile from "../assets/images/services/creativeWritingSubcontent/mobile/cw_img_2.png";

import cw_sub from "../assets/images/services/creativeWritingSubcontent/service_cw_sub.png";
import cw_sub_mobile from "../assets/images/services/creativeWritingSubcontent/mobile/services_cw_subContent.png";


import articles_text_img_1 from "../assets/images/services/articles/service_articles_img1.png";
import articles_text_img_2 from "../assets/images/services/articles/service_articles_img2.png";

import articles_text_img_1_mobile from "../assets/images/services/articles/mobile/articles_img_1.png";
import articles_text_img_2_mobile from "../assets/images/services/articles/mobile/articles_img_2.png";

import process_1 from "../assets/images/campaigns/processes/1.png";
import process_2 from "../assets/images/campaigns/processes/2.png";
import { ServiceOutroContent } from "../pages/services/ServiceContentOutro";
// import { HoveredButton } from "../components/HoveredButton";
import { OutroLeftContent } from "../pages/services/ServicesOutroLeft";
import AnimatedContent from "../components/AnimatedContent";
import GradientText from "../components/GradientText";
import useWindowDimensions from "../hooks/useWindowDimensions";

import dc_mobile_flipper_1 from "../assets/images/services/campaigns/mobile/digital_campaigns_flipper/1.png";
import dc_mobile_flipper_2 from "../assets/images/services/campaigns/mobile/digital_campaigns_flipper/2.png";
import dc_mobile_flipper_3 from "../assets/images/services/campaigns/mobile/digital_campaigns_flipper/3.png";

import masterclass_mobile_flipper_1 from "../assets/images/services/masterclasses/mobile/services_masterclasses/1.png";
import masterclass_mobile_flipper_2 from "../assets/images/services/masterclasses/mobile/services_masterclasses/2.png";
import masterclass_mobile_flipper_3 from "../assets/images/services/masterclasses/mobile/services_masterclasses/3.png";

import pne_mobile_flipper_1 from "../assets/images/services/pne/mobile/services_pne_flipper/1.png";
import pne_mobile_flipper_2 from "../assets/images/services/pne/mobile/services_pne_flipper/2.png";
import pne_mobile_flipper_3 from "../assets/images/services/pne/mobile/services_pne_flipper/3.png";
import ImageCarousel from "../components/mobile/Carousal";
import { HoveredButton } from "../components/HoveredButton";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import hover_button from "../assets/images/buttons/hover_button.png";

const campaignsFlipperImages = [dc_mobile_flipper_1, dc_mobile_flipper_2, dc_mobile_flipper_3];
const masterclassFlipperImages = [masterclass_mobile_flipper_1, masterclass_mobile_flipper_2, masterclass_mobile_flipper_3];
const pneFlipperImages = [pne_mobile_flipper_1, pne_mobile_flipper_2, pne_mobile_flipper_3];

const steps = [
    "Consultative Session",
    "Conceptualisation of campaign",
    "Shoot - photo and video undertaken by Richa",
    "Editing, Recording & Reviewing",
    "Publishing",
];

const articleCategories = ["Diamonds", "Gemstones", "Jewellery", "No Stone Unturned"];

export const useServices = () => {

    const { width } = useWindowDimensions();
    const navigate = useNavigate();
    const [isHovering, setIsHovering] = useState(false);

    return [
        {
            id: 1,
            name: "Digital Campaigns",
            serviceHeading: (
                <>
                    CAMPAIGNS
                </>
            ),
            firstSectionText: <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen and a deep-rooted passion for the gem and jewellery industry. Armed with a Bachelor's degree in Commerce, an MBA, and specialized training from the Gemological Institute of America (GIA), she combines business strategy with captivating storytelling to craft impactful digital campaigns.
                <div
                    onClick={() => window.open("https://www.instagram.com/richagoyalsikri/?hl=en")}
                    style={{ cursor: "pointer", width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center", height: "6rem" }}>
                    {!isHovering && <div
                        onMouseEnter={() => setIsHovering(true)}
                        style={{
                            fontSize: width < 600 ? "1.2rem" : "1.5rem",
                            marginTop: "2rem",
                            textAlign: "center",
                            color: "#C9B083",
                            fontFamily: "azo-sans-web, sans-serif",
                            fontWeight: 100
                        }}>
                        EXPLORE DIGITAL CAMPAIGNS
                    </div>}
                    {isHovering && <div
                        onMouseLeave={() => setIsHovering(false)}
                        style={{ position: "relative" }}
                    >
                        <img
                            onMouseLeave={() => setIsHovering(false)}
                            style={{
                                zIndex: 100,
                                marginTop: "1rem",
                                width: width > 600 ? "27rem" : "23rem",
                                height: width > 600 ? "5rem" : "4rem"
                            }}
                            src={hover_button} />
                        <div style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            fontSize: width < 600 ? "1.2rem" : "1.5rem",
                            textAlign: "center",
                            color: "#C9B083",
                            fontFamily: "azo-sans-web, sans-serif",
                            fontWeight: 100,
                            width: "25rem"
                        }}>
                            EXPLORE DIGITAL CAMPAIGNS
                        </div>
                    </div>
                    }
                </div>
            </div>,
            secondSectionText: "Her expertise lies in translating complex concepts into compelling narratives that engage diverse audiences, ranging from collectors and connoisseurs to industry professionals. Whether it’s unveiling a high jewellery collection, amplifying the voices of visionary designers, curating behind-the-scenes insights from global exhibitions, mines, manufacturing centres or unpacking solutions and services, Richa’s campaigns are designed to resonate and engage. With a journalistic eye and a marketer’s precision, she builds authentic brand stories that inspire, educate, and elevate luxury narratives in the digital space.",
            firstSectionImg: width > 600 ? digital_campaigns_img_1 : digital_campaigns_img_1_mobile,
            secondSectionImg: width > 600 ? digital_campaigns_img_2 : digital_campaigns_img_2_mobile,
            shouldNotBrightenFirstImage: true,
            shouldNotBrightenSecondImage: false,
            mobileImgBreak: process_1,
            img1Height: width < 600 && "45rem",
            img2Height: width < 600 ? "65rem" : "60rem",
            img1Id: "service_dc_1",
            img2Id: "service_dc_2",
            firstImageBrightnessValue: "30%",
            secondImageBrightnessValue: "",
            outro: (<ServiceOutroContent
                titledCardImg1={process_2}
                titledCardImg2={process_1}
                serviceId={1}
                mobileFlipperImages={campaignsFlipperImages}
                leftSide={
                    <OutroLeftContent
                        buttonHeading="GET IN TOUCH"
                        serviceId={1}
                        heading={(
                            <>
                                RICHA'S PROCESS:
                            </>
                        )}
                        lastParaText={
                            <div style={{ textAlign: width < 600 ? "center" : "left", marginBottom: "0rem" }} className="process-text">
                                <motion.ul className="process-steps">
                                    {steps.map((step, index) => (
                                        <li key={index}>
                                            {index + 1}. {step}
                                        </li>
                                    ))}
                                </motion.ul>
                                <div style={{ width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center" }}>
                                    <HoveredButton
                                        onClick={() => {
                                            navigate("/contact");
                                            window.scrollTo({
                                                top: 0,
                                                behavior: "smooth"
                                            })
                                        }}
                                        text="GET IN TOUCH"
                                        borderWidth="14rem"
                                        borderHeight="3rem"
                                        initialTextPosition={width > 600 ? "left" : "center"}
                                        customStyle={{ backgroundColor: "transparent", color: "#C9B083" }}
                                        textStyle={{ color: "#C9B083" }}
                                        buttonStyle={{
                                            fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                            marginTop: "2rem",
                                            textAlign: "center"
                                        }}
                                    />
                                </div>
                            </div>
                        }
                    />
                }
            />)
        },
        {
            id: 2,
            name: "Articles",
            firstSectionText:
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    Richa Goyal Sikri is an acclaimed journalist specializing in gemstones, diamonds, and jewellery. With a journey that began in 2014 through curated mine-to-market experiences and formal education in colored gemstones from GIA, she has become a trusted voice in the industry. Her work has been featured in prestigious publications such as Harper's Bazaar, Vogue, ELLE, Robb Report, Natural Diamond Council, India Today, and RAPAPORT magazine. Richa is celebrated for her ability to blend meticulous research with compelling narratives, making complex topics both accessible and inspiring.
                    <div
                        onClick={() => {
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                            navigate("/contact");
                        }}
                        style={{ cursor: "pointer", width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center", height: "6rem" }}>
                        {!isHovering && <div
                            onMouseEnter={() => setIsHovering(true)}
                            style={{
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                marginTop: "2rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100
                            }}>
                            GET IN TOUCH
                        </div>}
                        {isHovering && <div
                            onMouseLeave={() => setIsHovering(false)}
                            style={{ position: "relative" }}
                        >
                            <img
                                onMouseLeave={() => setIsHovering(false)}
                                style={{
                                    zIndex: 100,
                                    marginTop: "1rem",
                                    width: "18rem",
                                }}
                                src={hover_button} />
                            <div style={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100,
                                width: "18rem"
                            }}>
                                GET IN TOUCH
                            </div>
                        </div>
                        }
                    </div>
                </div>,
            secondSectionText: "As the author of the book No Stone Unturned, Richa unveils the untold stories of Africa's gemstone trade, capturing the lives of miners, merchants, and local communities. Her work goes beyond storytelling: it forges connections between cultures, traditions, and the global jewellery industry. With her authentic voice and dedication to excellence, Richa continues to educate and inspire audiences, leaving a lasting legacy in the world of gems and luxury.",
            firstSectionImg: width > 600 ? articles_text_img_1 : articles_text_img_1_mobile,
            secondSectionImg: width > 600 ? articles_text_img_2 : articles_text_img_2_mobile,
            shouldNotBrightenFirstImage: false,
            shouldNotBrightenSecondImage: false,
            img1Id: "service_article_1",
            img2Id: "service_article_2",
            img1Height: width < 600 ? "65rem" : "60rem",
            mobileImgBreak: "",
            firstImageBrightnessValue: "",
            secondImageBrightnessValue: "",
            serviceHeading: (
                <div>
                    ARTICLES
                </div>
            ),
            subContent: "",
            outro: (
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    textAlign: "center",
                    width: "90vw",
                    margin: width > 600 ? "3rem auto 2rem auto" : "3rem auto 0 auto"
                }}>
                    <GradientText style={{
                        lineHeight: 1.2,
                    }}
                        className="profile--richaEnthusiast">
                        EXPLORE ALL ARTICLES
                    </GradientText>
                    {width > 600 && <div className="book-nav-wrapper-2"
                        style={{
                            position: "relative",
                            width: "50vw",
                            marginTop: "2rem"
                            // height: "4.5rem"
                        }}>
                        <div className="book-nav-text-container"
                        >
                            <div className="book-nav-text-wrapper"
                                style={{
                                    display: "flex",
                                    flexDirection: "row",
                                    justifyContent: "space-around",
                                    position: "sticky",
                                    width: "100%",
                                    top: "0",
                                }}>
                                {articleCategories.map((article, index) => {
                                    return (
                                        <h2 key={index}>
                                            <a
                                                href={`/articles#${article.toLowerCase().replace(/\s+/g, '-')}`}
                                                style={{
                                                    color: "#C9B083",
                                                }}
                                            >
                                                {article}
                                            </a>
                                        </h2>
                                    );
                                })}
                            </div>
                        </div>
                    </div>}
                    {width < 600 && (
                        <div className="book-nav-wrapper-2"
                            style={{
                                position: "sticky",
                                top: "2.5%",
                                marginTop: "1rem"
                            }}>
                            <div className="book-nav-text-container"
                            >
                                <div className="book-nav-text-wrapper"
                                    style={{
                                        display: "flex",
                                        flexDirection: "column",
                                        justifyContent: "space-around",
                                        width: "100%",
                                        top: "0",
                                    }}>
                                    {articleCategories.map((article, index) => {
                                        return (
                                            <h2 style={{ fontSize: "1.2rem" }} key={index}>
                                                <a
                                                    href={`/articles#${article.toLowerCase().replace(/\s+/g, '-')}`}
                                                    style={{
                                                        color: "#C9B083",
                                                    }}
                                                >
                                                    {article}
                                                </a>
                                            </h2>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
                </div>

            )
        },
        {
            id: 3,
            name: "Creative Writing",
            firstSectionText:
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    Richa Goyal Sikri is a distinguished creative writer, journalist, gemologist and author, celebrated for her ability to weave intricate narratives that captivate and inform. With a rich background in the gems and jewellery sector, she brings a unique blend of industry expertise and storytelling prowess to her writing. Her work has graced the pages of esteemed publications such as Harper's Bazaar, ELLE, Robb Report, and Vogue, where she delves into the artistry and heritage of fine jewellery.
                    <div
                        onClick={() => {
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                            navigate("/contact");
                        }}
                        style={{ cursor: "pointer", width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center", height: "6rem" }}>
                        {!isHovering && <div
                            onMouseEnter={() => setIsHovering(true)}
                            style={{
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                marginTop: "2rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100
                            }}>
                            GET IN TOUCH
                        </div>}
                        {isHovering && <div
                            onMouseLeave={() => setIsHovering(false)}
                            style={{ position: "relative" }}
                        >
                            <img
                                onMouseLeave={() => setIsHovering(false)}
                                style={{
                                    zIndex: 100,
                                    marginTop: "1rem",
                                    width: "18rem",
                                }}
                                src={hover_button} />
                            <div style={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100,
                                width: "18rem"
                            }}>
                                GET IN TOUCH
                            </div>
                        </div>
                        }
                    </div>
                </div>,
            secondSectionText: "In her acclaimed book, No Stone Unturned, Richa unveils the hidden world of Africa's gemstone trade, sharing real-life tales of miners, merchants, and local insiders. This work exemplifies her commitment to authenticity and depth, qualities she brings to every project. Companies seeking a writer who can create compelling, research-driven content will find in Richa a professional dedicated to excellence and storytelling that resonates.",
            firstSectionImg: width > 600 ? cw_img_1_desktop : cw_img_1_mobile,
            secondSectionImg: width > 600 ? cw_img_2_desktop : cw_img_2_mobile,
            shouldNotBrightenFirstImage: false,
            shouldNotBrightenSecondImage: false,
            firstImageBrightnessValue: "",
            secondImageBrightnessValue: "",
            img1Id: "service_cw_1",
            img2Id: "service_cw_2",
            serviceHeading: (
                <>
                    CREATIVE WRITING
                </>
            ),
            backgroundImage: cw_bg,
            outro: (
                <ServiceOutroContent
                    serviceId={3}
                    leftSide={
                        <OutroLeftContent
                            serviceId={3}
                            lastParaText={
                                <>
                                    Every jewel has a story. The right words can make it shimmer long after the showcase lights dim. Richa Goyal Sikri works with jewellers, designers, gem and diamond houses, and mining companies to shape those stories - whether it's for websites, brochures, or digital campaigns. The aim? To translate your vision into words that connect with your audience and feel as timeless and authentic as the pieces you create.
                                    <div style={{ width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center" }}>
                                        <HoveredButton
                                            onClick={() => {
                                                navigate("/contact");
                                                window.scrollTo({
                                                    top: 0,
                                                    behavior: "smooth"
                                                })
                                            }}
                                            text="GET IN TOUCH"
                                            borderWidth="14rem"
                                            borderHeight="3rem"
                                            initialTextPosition={width > 600 ? "left" : "center"}
                                            customStyle={{ backgroundColor: "transparent", color: "#C9B083" }}
                                            textStyle={{ color: "#C9B083" }}
                                            buttonStyle={{
                                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                                marginTop: "2rem",
                                                textAlign: "center"
                                            }}
                                        />
                                    </div>
                                </>
                            }

                            buttonHeading="THE BOOK"
                        />
                    }
                    titledCardImg1={cw_img_1}
                    titledCardImg2={cw_img_2}
                />

            ),
            subContent: <AnimatedContent><img id="GEMFIELDSImage" style={{ scale: "0.8" }} src={cw_sub} className="services-cw-img" /></AnimatedContent>,
            mobileSubContent: <div><img style={{ scale: "0.8", width: "90%", marginLeft: "1rem" }} src={cw_sub_mobile} className="services-cw-img" /></div>
        },
        {
            id: 4,
            name: "Masterclasses",
            firstSectionText:
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", }}>
                    Richa Goyal Sikri is a renowned expert in the world of gemstones, diamonds, and luxury jewellery, offering an unparalleled depth of knowledge and an engaging teaching style. A gemologist, author, journalist she has  a proven track record of delivering insightful and impactful masterclasses for prestigious brands such as Fabergé, Buccellati, The Art Science Museum of Singapore, GemGenève, UltraLuxe Festival Singapore, and the YPO (Young President's Organization) to name a few. Her masterclasses are designed to provide a thorough understanding of the gem and jewellery industry, combining in-depth research, historical context, and practical insights.
                    <div
                        onClick={() => {
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                            navigate("/contact");
                        }}
                        style={{ cursor: "pointer", width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center", height: "6rem" }}>
                        {!isHovering && <div
                            onMouseEnter={() => setIsHovering(true)}
                            style={{
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                marginTop: "2rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100
                            }}>
                            GET IN TOUCH
                        </div>}
                        {isHovering && <div
                            onMouseLeave={() => setIsHovering(false)}
                            style={{ position: "relative" }}
                        >
                            <img
                                onMouseLeave={() => setIsHovering(false)}
                                style={{
                                    zIndex: 100,
                                    marginTop: "1rem",
                                    width: "18rem",
                                }}
                                src={hover_button} />
                            <div style={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100,
                                width: "18rem"
                            }}>
                                GET IN TOUCH
                            </div>
                        </div>
                        }
                    </div>
                </div>,
            secondSectionText: "Whether you are looking to enhance your knowledge in gemology, learn about diamond grading, or explore the artistry behind high-end jewellery design, Richa's expert-led sessions offer a unique opportunity to learn from one of the best in the field.",
            firstSectionImg: width > 600 ? masterclasses_img_1 : masterclasses_img_1_mobile,
            secondSectionImg: width > 600 ? masterclasses_img_2 : masterclasses_img_2_mobile,
            shouldNotBrightenFirstImage: false,
            shouldNotBrightenSecondImage: false,
            img1Id: "service_masterclass_1",
            img2Id: "service_masterclass_2",
            firstImageBrightnessValue: "",
            secondImageBrightnessValue: "",
            img1Height: "60rem",
            mobileSubContent: <div style={{ marginTop: "3rem" }}>
                <ImageCarousel images={masterclassFlipperImages} />,
            </div>,
            lastParaText: "Whether you are looking to enhance your knowledge in gemology, learn about diamond grading, or explore the artistry behind high-end jewellery design, Richa's expert-led sessions offer a unique opportunity to learn from one of the best in the field.",
            serviceHeading: (
                <>
                    MASTERCLASSES
                </>
            ),
            mobileImgBreak: masterclasses_img_1_outro,
            outro: (<ServiceOutroContent
                titledCardImg1={masterclasses_img_1_outro}
                titledCardImg2={masterclasses_img_2_outro}
                leftSide={
                    <OutroLeftContent
                        lastParaText={
                            <>
                                Whether you are looking to enhance your knowledge in gemology, learn about diamond grading, or explore the artistry behind high-end jewellery design, Richa's expert-led sessions offer a unique opportunity to learn from one of the best in the field.
                                <div style={{ width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center" }}>
                                    <HoveredButton
                                        onClick={() => {
                                            navigate("/contact");
                                            window.scrollTo({
                                                top: 0,
                                                behavior: "smooth"
                                            })
                                        }}
                                        text="GET IN TOUCH"
                                        borderWidth="14rem"
                                        borderHeight="3rem"
                                        initialTextPosition={width > 600 ? "left" : "center"}
                                        customStyle={{ backgroundColor: "transparent", color: "#C9B083" }}
                                        textStyle={{ color: "#C9B083" }}
                                        buttonStyle={{
                                            fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                            marginTop: "2rem",
                                            textAlign: "center"
                                        }}
                                    />
                                </div>
                            </>
                        }
                        heading={(
                            <>
                                COLLABORATE
                                WITH RICHA
                            </>
                        )} />
                }
            />)
        },
        {
            id: 5,
            name: "Panels And Speaking Engagements",
            firstSectionText:
                <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
                    {width > 600 ?
                        "Richa Goyal Sikri is an accomplished moderator and speaker, known for her expertise in gemstones, diamonds, and the jewellery industry. With years of experience curating and moderating high-profile panel discussions, Richa has lent her voice to some of the most prestigious events in the industry, including the World Emerald Symposium in Colombia, the Congress of the International Colored Stone Association (ICA), the Gübelin Panel on Artificial Intelligence, CIBJO World Jewellery Confederation, GemGèneve, Vogue Singapore Salon, Doha International Diamond, Gemstone Conference and the Gem & Jewellery Export Promotion Council of India (GJEPC), among others. Her ability to bring out meaningful conversations on stage, guide discussions with clarity, and engage audiences with insightful commentary has made her a sought-after speaker at global conferences." : "Richa Goyal Sikri is an accomplished moderator and speaker, known for her expertise in gemstones, diamonds, and the jewellery industry. With years of experience curating and moderating high-profile panel discussions, Richa has lent her voice to some of the most prestigious events in the industry, including the World Emerald Symposium in Colombia, the Congress of the International Colored Stone Association (ICA), the Gübelin Panel on Artificial Intelligence, CIBJO World Jewellery Confederation, GemGèneve, Vogue Singapore Salon, Doha International Diamond, Gemstone Conference and the Gem & Jewellery Export Promotion Council of India (GJEPC), among others."
                    }
                    <div
                        onClick={() => {
                            window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            })
                            navigate("/contact");
                        }}
                        style={{ cursor: "pointer", width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center", height: "6rem" }}>
                        {!isHovering && <div
                            onMouseEnter={() => setIsHovering(true)}
                            style={{
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                marginTop: "2rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100
                            }}>
                            GET IN TOUCH
                        </div>}
                        {isHovering && <div
                            onMouseLeave={() => setIsHovering(false)}
                            style={{ position: "relative" }}
                        >
                            <img
                                onMouseLeave={() => setIsHovering(false)}
                                style={{
                                    zIndex: 100,
                                    marginTop: "1rem",
                                    width: "18rem",
                                }}
                                src={hover_button} />
                            <div style={{
                                position: "absolute",
                                top: "50%",
                                left: "50%",
                                transform: "translate(-50%, -50%)",
                                fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                textAlign: "center",
                                color: "#C9B083",
                                fontFamily: "azo-sans-web, sans-serif",
                                fontWeight: 100,
                                width: "18rem"
                            }}>
                                GET IN TOUCH
                            </div>
                        </div>
                        }
                    </div>
                </div>
            ,
            // firstSectionText: 
            // width > 600 ? 
            // "Richa Goyal Sikri is an accomplished moderator and speaker, known for her expertise in gemstones, diamonds, and the jewellery industry. With years of experience curating and moderating high-profile panel discussions, Richa has lent her voice to some of the most prestigious events in the industry, including the World Emerald Symposium in Colombia, the Congress of the International Colored Stone Association (ICA), the Gübelin Panel on Artificial Intelligence, CIBJO World Jewellery Confederation, GemGèneve, Vogue Singapore Salon, Doha International Diamond, Gemstone Conference and the Gem & Jewellery Export Promotion Council of India (GJEPC), among others. Her ability to bring out meaningful conversations on stage, guide discussions with clarity, and engage audiences with insightful commentary has made her a sought-after speaker at global conferences." : "Richa Goyal Sikri is an accomplished moderator and speaker, known for her expertise in gemstones, diamonds, and the jewellery industry. With years of experience curating and moderating high-profile panel discussions, Richa has lent her voice to some of the most prestigious events in the industry, including the World Emerald Symposium in Colombia, the Congress of the International Colored Stone Association (ICA), the Gübelin Panel on Artificial Intelligence, CIBJO World Jewellery Confederation, GemGèneve, Vogue Singapore Salon, Doha International Diamond, Gemstone Conference and the Gem & Jewellery Export Promotion Council of India (GJEPC), among others.",
            lastParaText: "Whether leading thought-provoking panel discussions or delivering expert insights at international forums, Richa brings both authority and a unique perspective, making her an ideal candidate for any event related to the diamond, gem and jewellery industry.",
            firstSectionImg: width > 600 ? pne_img_1 : pne_img_1_mobile,
            secondSectionImg: width > 600 ? pne_img_2 : pne_img_2_mobile,
            shouldNotBrightenFirstImage: false,
            shouldNotBrightenSecondImage: false,
            firstImageBrightnessValue: "",
            secondImageBrightnessValue: "",
            img1Id: "service_pne_1",
            img2Id: "service_pne_2",
            img1Height: "65rem",
            serviceHeading: (
                <div style={{}}>
                    PANELS & SPEAKING ENGAGEMENTS
                </div>
            ),
            mobileSubContent: <div style={{ marginTop: "3rem" }}>
                <ImageCarousel images={pneFlipperImages} />,
            </div>,
            mobileImgBreak: pne_img_1,
            outro: (<ServiceOutroContent
                serviceId={5}
                titledCardImg1={pne_img_1_outro}
                titledCardImg2={pne_img_2_outro}
                leftSide={
                    <OutroLeftContent heading={(
                        <>
                            COLLABORATE
                            WITH RICHA
                        </>
                    )}
                        lastParaText={
                            <>
                                Whether leading thought-provoking panel discussions or delivering expert insights at international forums, Richa brings both authority and a unique perspective, making her an ideal candidate for any event related to the diamond, gem and jewellery industry.
                                <div style={{ width: width < 600 && "100%", display: width < 600 && "flex", justifyContent: "center" }}>
                                    <HoveredButton
                                        onClick={() => {
                                            navigate("/contact");
                                            window.scrollTo({
                                                top: 0,
                                                behavior: "smooth"
                                            })
                                        }}
                                        text="GET IN TOUCH"
                                        borderWidth="14rem"
                                        borderHeight="3rem"
                                        initialTextPosition={width > 600 ? "left" : "center"}
                                        customStyle={{ backgroundColor: "transparent", color: "#C9B083" }}
                                        textStyle={{ color: "#C9B083" }}
                                        buttonStyle={{
                                            fontSize: width < 600 ? "1.2rem" : "1.5rem",
                                            marginTop: "2rem",
                                            textAlign: "center"
                                        }}
                                    />
                                </div>
                            </>
                        }
                    />
                }
            />)
        }
    ]
} 