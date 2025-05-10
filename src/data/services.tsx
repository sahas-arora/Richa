import dc_bg from "../assets/images/services/backgrounds/digital_campains.png";
import articles_bg from "../assets/images/services/backgrounds/articles.png";
import cw_bg from "../assets/images/services/backgrounds/creativeWriting.png";
import master_bg from "../assets/images/services/backgrounds/masterclass.png";
import pne_bg from "../assets/images/services/backgrounds/pne.png";
import { InstaRow } from "../pages/campaigns/InstaRow";
import AnimatedContent from "../components/AnimatedContent";
import { motion } from "framer-motion";
import { ArticleColumn } from "../components/ArticleColumn";
import { articles } from "../data/articles";


import img1 from "../assets/images/services/pne_outro/1.png";
import img2 from "../assets/images/services/pne_outro/2.png";
import img3 from "../assets/images/services/pne_outro/3.png";
import img4 from "../assets/images/services/pne_outro/4.png";

const pneOutroImages = [img1, img2, img3, img4]




const imagesMap: Record<string, { default: string }> = import.meta.glob(
    "../../assets/images/services/creativeWritingSubContent/*.png",
    { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const diamondArticles = articles.filter(
    (category) => category.name === "Diamonds"
)[0];


export const services = [
    {
        id: 1,
        name: "Digital Campaigns",
        text: "Richa Goyal Sikri elevates digital storytelling in the gem and jewellery industry. With three decades of expertise, her campaigns on Instagram and LinkedIn captivate and educate, blending meticulous research with genuine narratives.",
        backgroundImage: dc_bg,
        subContent: (
            <InstaRow style={{ margin: "40.5rem auto 0 auto", justifyContent: "space-between", width: "90%" }} imageStyle={{ marginBottom: "4rem ", height: "inherit", padding: 0 }} />
        )
    },
    {
        id: 2,
        name: "Articles",
        text: "An acclaimed journalist and gemologist, Richa crafts articles that delve deep into the world of gems and jewellery. Her works, featured in leading publications, combine expertise with eloquence to captivate readers.",
        backgroundImage: articles_bg,
        subContent: (
            <div className="media-coverage-articles-container" style={{ zIndex: 1, marginTop: "60vh" }}>
                <AnimatedContent>
                    <div className="articles-row">

                        {diamondArticles.articles.slice(0, 4).map((article, index) => {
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
        )
    },
    {
        id: 3,
        name: "Creative Writing",
        text: "Richa Goyal Sikri is synonymous with engaging and informed creative writing. Her profound insights into the gem and jewellery industry enrich her narratives, from magazine features to her book, No Stone Unturned.",
        backgroundImage: cw_bg,
        subContent: ""

    },
    {
        id: 4,
        name: "Masterclass",
        text: "Richa shares her unparalleled gem and jewellery knowledge through masterclasses. Tailored for industry aficionados, her sessions illuminate gemmology and luxury jewellery design, backed by decades of expertise.",
        backgroundImage: master_bg,
        subContent: ""
    },
    {
        id: 5,
        name: "Panels & Speaking Engagements",
        text: "Richa Goyal Sikri is a revered figure on the speaking circuit, known for her insightful moderation of panels and enriching discussions at prestigious industry events worldwide.",
        backgroundImage: pne_bg,
        subContent: (<InstaRow images={pneOutroImages} style={{ margin: "38.5rem auto 0 auto", zIndex: 100, justifyContent: "space-between", width: "90%" }} imageStyle={{ marginBottom: "4rem ", height: "inherit", padding: 0 }} />)
    }
]