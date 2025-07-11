/* eslint-disable @typescript-eslint/no-explicit-any */
import { ContentWithBorder } from "./ContentWithBorder";
import { motion } from "framer-motion";
import { HoveredButton } from "./HoveredButton";
import { useCallback, useMemo } from "react";
import useWindowDimensions from "../hooks/useWindowDimensions";

export const ArticleColumn = ({ article, img }: { article: any; img?: string; }) => {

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
      :
      // <div style={{ padding: " 1rem" }}>
      <ContentWithBorder
        // borderHeight="17.5vh"
        borderHeight="clamp(12.5rem, 10vw, 14rem)"
        borderWidth="clamp(12.5rem, 10vw, 14rem)"
        // borderHeight="clamp(11rem, 10vw, 14rem)"
        // borderWidth="clamp(11rem, 10vw, 14rem)"
        borderRadius="2rem"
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
    // </div>
  }, [article.img, width]);

  if (img) {
    return (
      <div style={{ padding: "1rem" }}>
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
          <h3>{article.label}</h3>
          <div
            style={{
              width: "10vw",
              cursor: "pointer",
              margin: "1rem 0 1rem 0",
              border: "1px solid red"
              // paddingBottom: "1rem",
            }}
          >
            <HoveredButton
              borderWidth="120px"
              borderHeight="30px"
              leftDistance="62px"
              text="Read More"
              textStyle={{ fontSize: "1.2rem" }}
              customStyle={{
                color: "#C9B083",
                fontSize: "1.2rem",
              }}
              onClick={onReadMoreClick}
              initialTextPosition="center"
              initialTextColor="#cccccc"
              buttonStyle={{
                fontSize: "1.2rem",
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
        <h3 style={{ margin: "0 auto" }}>{article.label}</h3>
        <div
          style={{
            width: "10vw",
            cursor: "pointer",
            margin: "1rem 0 1rem 0",
            // paddingBottom: "1rem",
          }}
        >
          <HoveredButton
            onClick={onReadMoreClick}
            borderWidth="120px"
            borderHeight="30px"
            text="Read More"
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
