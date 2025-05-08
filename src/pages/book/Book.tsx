import { BookHeader } from "./BookHeader";
import { BookIntro } from "./BookIntro";
import { MediaCoverage } from "./MediaCoverage";
import book_outro from "../../assets/images/book/intro/book_outro.png";

// import "../../sass/main.scss";
import ScrollReveal from "../../components/ScrollReveal";

export const Book = () => {
    return (
        <div className="book-container">
            <BookHeader />
            {/* <BookIntro /> */}
            <ScrollReveal
                baseOpacity={0.1}
                enableBlur={true}
                baseRotation={0}
                blurStrength={4}
                containerClassName="book-intro--p"
                textClassName="book-intro--p-h2"
                addMargin={"-3rem 10rem"}
            >
                Richa Goyal Sikri is a digital storyteller with a sharp marketing
                acumen and a deep-rooted passion for the gem and jewellery industry.
                Armed with a Bachelor's degree in Commerce, an MBA, and specialized
                training from the Gemological Institute of America (GIA), she combines
                business strategy with captivating storytelling to craft impactful
                digital campaigns.
            </ScrollReveal>
            <MediaCoverage />
            <img src={book_outro} className="book-container-outro" />
        </div>
    )
}