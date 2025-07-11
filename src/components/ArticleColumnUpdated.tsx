import { useCallback } from "react";
import { IArticle } from "../data/articles"
import { ContentWithBorder } from "./ContentWithBorder"
import { HoveredButton } from "./HoveredButton"


export const ArticleColumnUpdated = ({ article }: { article: IArticle }) => {

    const onReadMoreClick = useCallback(() => {
        return window.open(article.link)
    }, [article.link]);

    return (
        <div className="article-column-container">
            <ContentWithBorder style={{ alignSelf: "end" }} borderHeight={"15rem"} borderWidth={"15rem"} borderColor="transparent" disableBorder borderRadius={"20px"}>
                <div
                    className="article-column-img"
                    style={{
                        backgroundImage: `url(${article.img})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center"
                    }}
                ></div>
            </ContentWithBorder>
            <h4>
                {article.publisher}
            </h4>
            <h3>{article.label}</h3>
            <div
            >
                <HoveredButton
                    onClick={onReadMoreClick}
                    borderWidth="120px"
                    borderHeight="30px"
                    text="Read More"
                    leftDistance="62px"
                    initialTextPosition="center"
                    initialTextColor={"#cccccc"}
                    customStyle={{
                        fontSize: "1.3rem",
                    }}
                />
            </div>
        </div>
    )
}