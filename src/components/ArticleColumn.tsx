/* eslint-disable @typescript-eslint/no-explicit-any */
import { ContentWithBorder } from "./ContentWithBorder";
import { motion } from "framer-motion";
import { HoveredButton } from "./HoveredButton";
import { useCallback, useMemo } from "react";
import useWindowDimensions from "../hooks/useWindowDimensions";

export const ArticleColumn = ({ article, img, labelWidth }: { article: any; img?: string; labelWidth?: string; }) => {

  const { width } = useWindowDimensions();

  const onReadMoreClick = useCallback(() => {
    return window.open(article.link)
  }, [article.link]);


  const renderArticleImage = useMemo(() => {
    return width > 600 ?
      <ContentWithBorder
        borderHeight="12rem"
        borderWidth="12rem"
        borderRadius="20px"
        disableBorder
        borderColor="transparent"
      >
        <div
          className="article-image"
          style={{
            backgroundImage: `url(${article.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        ></div>
      </ContentWithBorder>
      : <ContentWithBorder
        borderHeight="8rem"
        borderWidth="8rem"
        borderRadius="20px"
        disableBorder
        borderColor="transparent"
      >
        <div
          className="article-image"
          style={{
            backgroundImage: `url(${article.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        ></div>
      </ContentWithBorder>
  }, [article.img, width]);

  if (img) {
    return (
      <div style={{ height: "25vh" }}>
        <div className="article-image">
          <img src={img} />
        </div>
        <h4>{article.publisher}</h4>
        <motion.div
          className="article-info-container"
          whileHover={{
            transition: { duration: 0.02 }
          }}
        >
          <h3 style={{ width: "100%" }}>{article.label}</h3>
          <div
          >
            <HoveredButton
              borderWidth="120px"
              borderHeight="30px"
              leftDistance="62px"
              text="Read More"
              customStyle={{
                color: "#C9B083",
                fontSize: "1.3rem",
              }}
              onClick={onReadMoreClick}
              initialTextPosition="center"
              initialTextColor="#cccccc"
              buttonStyle={{
                marginTop: "2rem"
              }}
            />
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      {renderArticleImage}
      <h4>{article.publisher}</h4>
      <motion.div
        className="article-info-container"
        whileHover={{
          transition: { duration: 0.02 }
        }}
      >
        <h3 style={{ width: labelWidth ? labelWidth : "100%" }}>{article.label}</h3>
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
      </motion.div>
    </>
  );
};
