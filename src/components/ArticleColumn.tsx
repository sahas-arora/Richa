import { useMemo, useState } from "react";
import { ImageWithBorder } from "./Image";
import { motion } from "framer-motion";
import SvgButton from "./BorderedButton";
import { ReadMoreButton } from "./ReadMoreButton";


export const ArticleColumn = ({ article, articleKey }) => {
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const renderReadMore = useMemo(() => {
    return isHovering ?
      <ReadMoreButton borderHeight={"2vh"} borderWidth={"10px"} disableBorder={false} borderRadius="20px">
        Read More
      </ReadMoreButton> : <p style={{ textDecoration: "none", color: "#cccccc", marginTop: "0", fontSize: "1rem", transition: "0.1s all ease-in" }}>
        READ MORE
      </p>
    // return <p>READ MORE</p>
  }, [isHovering]);


  return (

    <>
      <ImageWithBorder
        borderHeight="12rem"
        borderWidth="12rem"
        borderRadius="20px"
        disableBorder
      >
        <div
          className="image"
          style={{
            backgroundImage: `url(${article.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            // backgroundRepeat: "no"
          }}
        ></div>
      </ImageWithBorder>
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
          {/* <p
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
            style={{
              textDecoration: isHovering ? "none" : "underline",
              color: isHovering ? "#C9B083" : "#cccccc",
              marginTop: "0",
              fontSize: "1rem",
            }}
          >
            READ MORE
          </p> */}
        </div>
      </motion.div>
    </>
  );
};
