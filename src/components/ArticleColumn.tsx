import { useMemo, useState } from "react";
import { ContentWithBorder } from "./ContentWithBorder";
import { motion } from "framer-motion";
import { HoveredButton } from "./HoveredButton";

export const ArticleColumn = ({ article }) => {
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const renderReadMore = useMemo(() => {
    return <HoveredButton borderWidth="120px" text="Read More" customStyle={{
      color: "#C9B083",
      fontSize: "1.3rem"
    }} />
  }, []);
  // return (
  //   <ContentWithBorder
  //     borderHeight="25px"
  //     borderWidth="100px"
  //     borderRadius="8px"
  //     imageMargin="0px"
  //     {...(isHovering ? {} : { disableBorder: true, borderColor: "#141414" })}
  //   >
  //     <div
  //       style={{
  //         display: "flex",
  //         flexDirection: "column",
  //         justifyContent: "center",
  //         textAlign: "center",
  //         height: "100%",
  //         fontFamily: "AzSLight",
  //         color: "#808080",
  //         marginLeft: isHovering ? "0" : "-30px",
  //         transition: "margin .2s ease-in-out",
  //       }}
  //     >
  //       READ MORE
  //     </div>
  //   </ContentWithBorder>
  // );
  // }, [isHovering]);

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
