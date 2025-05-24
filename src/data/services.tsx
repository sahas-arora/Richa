import dc_bg from "../assets/images/services/backgrounds/digital_campains.png";
import articles_bg from "../assets/images/services/backgrounds/articles.png";
import cw_bg from "../assets/images/services/backgrounds/creativeWriting.png";
import master_bg from "../assets/images/services/backgrounds/masterclass.png";
import pne_bg from "../assets/images/services/backgrounds/pne.png";
import { InstaRow } from "../pages/campaigns/InstaRow";

import img1 from "../assets/images/services/pne_outro/1.png";
import img2 from "../assets/images/services/pne_outro/2.png";
import img3 from "../assets/images/services/pne_outro/3.png";
import img4 from "../assets/images/services/pne_outro/4.png";

import article_1 from "../assets/images/services/articles/service_article_1.png"
import article_2 from "../assets/images/services/articles/service_article_2.png"
import article_3 from "../assets/images/services/articles/service_article_3.png"
import article_4 from "../assets/images/services/articles/service_article_4.png"

import { MediaCoverage } from "../pages/book/MediaCoverage";
import AnimatedContent from "../components/AnimatedContent";


const pneOutroImages = [img1, img2, img3, img4]
const articleImages = [article_1, article_2, article_3, article_4]

export const services = [
    {
        id: 1,
        name: "Digital Campaigns",
        text: "Richa Goyal Sikri elevates digital storytelling in the gem and jewellery industry. With three decades of expertise, her campaigns on Instagram and LinkedIn captivate and educate, blending meticulous research with genuine narratives.",
        backgroundImage: dc_bg,
        subContent: (
            <InstaRow viewAll
                style={{
                    zIndex: 100000,
                    marginTop: "-5rem",
                    marginBottom: "4rem",
                    justifyContent: "space-between",
                    width: "90%",
                }}
                imageStyle={{
                    marginBottom: "0rem",
                    height: "inherit",
                    padding: 0
                }}
            />
        )
    },
    {
        id: 2,
        name: "Articles",
        text: "An acclaimed journalist and gemologist, Richa crafts articles that delve deep into the world of gems and jewellery. Her works, featured in leading publications, combine expertise with eloquence to captivate readers.",
        backgroundImage: articles_bg,
        subContent: (
            <AnimatedContent className="services-articles-container">
                <MediaCoverage renderArticleService images={articleImages} />
            </AnimatedContent>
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
        name: "Masterclasses",
        text: "Richa shares her unparalleled gem and jewellery knowledge through masterclasses. Tailored for industry aficionados, her sessions illuminate gemmology and luxury jewellery design, backed by decades of expertise.",
        backgroundImage: master_bg,
        subContent: ""
    },
    {
        id: 5,
        name: "Panels And Speaking Engagements",
        text: "Richa Goyal Sikri is a revered figure on the speaking circuit, known for her insightful moderation of panels and enriching discussions at prestigious industry events worldwide.",
        backgroundImage: pne_bg,
        subContent: (<InstaRow images={pneOutroImages} style={{
            // margin: "50rem auto 0 auto",
            margin: "-10rem auto 0 auto",
            border: 0,
            zIndex: 100, justifyContent: "space-between", width: "90%"
        }}
            imageStyle={{ marginBottom: "4rem ", height: "inherit", padding: 0 }} />)
    }
]