import { useMemo, useState } from "react";
import { ImageWithBorder } from "./Image"
import { motion } from "framer-motion";
import SvgButton from "./BorderedButton";


export const ArticleColumn = ({ article }) => {
    const [isHovering, setIsHovering] = useState<boolean>(false);

    // const renderReadMore = useMemo(() => {
    //     return <SvgButton borderColor={isHovering ? "#C9B083" : "#141414"}>
    //         <p style={{ textDecoration: isHovering ? "none" : "underline", color: isHovering ? "#C9B083" : "#cccccc", marginTop: "0", fontSize: "1rem", fontFamily: "Inter" }}>
    //             READ MORE
    //         </p>
    //     </SvgButton>
    // }, [isHovering]);


    return <motion.div
        key={article.id}
        className="article-column"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.02 }}
        whileHover={{ translateY: "-1rem" }}
    >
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
                    backgroundPosition: "center"
                    // backgroundRepeat: "no"
                }}
            ></div>
        </ImageWithBorder>
        <h4>{article.publisher}</h4>
        <motion.div
            className="article-info-container"
            whileHover={{
                transition: { duration: 0.02 }
            }}
        >
            <h3>{article.label}</h3>
            <div style={{ marginTop: "2rem" }} onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
                <p style={{ textDecoration: isHovering ? "none" : "underline", color: isHovering ? "#C9B083" : "#cccccc", marginTop: "0", fontSize: "1rem" }}>
                    READ MORE
                </p>


            </div>
            {/* <motion.p
            className="read-more-button"
            whileHover={{ 
                letterSpacing: '1px',
                transition: { duration: 0.2 }
            }}
        >
            READ MORE
        </motion.p> */}
        </motion.div>
    </motion.div>
}