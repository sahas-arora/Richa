import { useMemo, useState } from "react";
import { ContentWithBorder } from "./ContentWithBorder";
import { motion } from "framer-motion";
import { HoveredButton } from "./HoveredButton";

export const ArticleColumn = ({ article }) => {
  const renderReadMore = useMemo(() => {
    return (
      <HoveredButton borderWidth="120px" borderHeight="30px" text="Read More" customStyle={{
        color: "#C9B083",
        fontSize: "1.3rem",
        // marginTop: "2rem"
      }} />

    )
  }, []);
  return (
    <>
      <ContentWithBorder
        borderHeight="12rem"
        borderWidth="12rem"
        borderRadius="20px"
        disableBorder
      >
        <div
          className="article-image"
          style={{
            backgroundImage: `url(${article.img})`,
          }}
        ></div>
      </ContentWithBorder>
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
            text="Read More"
            customStyle={{
              color: "#C9B083",
              fontSize: "1.3rem",
            }}
            buttonStyle={{
              marginTop: "2rem"
            }}
          />
        </div>
      </motion.div>
    </>
  );
};
