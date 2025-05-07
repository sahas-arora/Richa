import { useMemo, useState } from "react";
import { ContentWithBorder } from "./ContentWithBorder";
import { motion } from "framer-motion";

export const ArticleColumn = ({ article, articleKey }) => {
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const renderReadMore = useMemo(() => {
    return isHovering ? (
      <ContentWithBorder
        borderHeight="25px"
        borderWidth="100px"
        borderRadius="8px"
        imageMargin="0px"
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            textAlign: 'center',
            height: '100%',
            fontFamily: 'AzSLight',
            color: '#C9B083',
            borderBottom: '1px solid #C9B083',
            // textDecoration: 'underline',
            transition: "0.1s all ease-in",
          }}
        >
          {" "}
          READ MORE
        </div>
      </ContentWithBorder>
    ) : (
      <p
        style={{
          textDecoration: "none",
          color: "#cccccc",
          marginTop: "0",
          fontSize: "1rem",
          transition: "0.1s all ease-in",
        }}
      >
        READ MORE
      </p>
    );
  }, [isHovering]);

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
          transition: { duration: 0.02 },
        }}
      >
        <h3 style={{ width: "100%" }}>{article.label}</h3>
        <div
          style={{ marginTop: "2rem" }}
          onMouseEnter={() => setIsHovering(true)}
          onMouseLeave={() => setIsHovering(false)}
        >
          {renderReadMore}
        </div>
      </motion.div>
    </>
  );
};
