import { CSSProperties, useMemo } from "react";

import instaImage_1 from "../../assets/images/campaigns/instaReels/dc_instaReel-1.png";
import instaImage_2 from "../../assets/images/campaigns/instaReels/dc_instaReel-2.png";
import instaImage_3 from "../../assets/images/campaigns/instaReels/dc_instaReel-3.png";
import instaImage_4 from "../../assets/images/campaigns/instaReels/dc_instaReel-4.png";
import AnimatedContent from "../../components/AnimatedContent";
import { HoveredButton } from "../../components/HoveredButton";
import { motion } from "framer-motion";

const instaImages = [instaImage_1, instaImage_2, instaImage_3, instaImage_4, instaImage_1];



export const InstaRow = ({
  style,
  imageStyle,
  images,
  viewAll,
  onViewAllClick,
}: {
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  images?: string[]
  viewAll?: boolean;
  onViewAllClick?: () => void;
}) => {


  const renderImageRow = useMemo(() => {
    return images ? images.map((img, i) => (
      <AnimatedContent
        delay={0}
        distance={0}
      >
        <motion.img
          whileHover={{
            transition: { duration: 0.02 },
            translateY: "-1rem"
          }}
          key={i}
          src={img}
          style={imageStyle ?? {}}
          className="dc-insta-image"
        />

      </AnimatedContent>
    )) : instaImages.map((img, i) => (
      <AnimatedContent
        delay={0}
        distance={0}
      >
        <motion.img
          whileHover={{
            translateY: "-1rem"
          }}
          key={i}
          src={img}
          style={imageStyle ?? {}}
          className="dc-insta-image"
        />

      </AnimatedContent>
    ))
  }, [imageStyle, images]);

  return (
    <div className="dc-insta-row-1" style={style ?? {}}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {renderImageRow}
      </div>
      {viewAll && <div
        style={{
          width: "10vw",
          cursor: "pointer",
          margin: "0rem 0",
          paddingBottom: "1rem"
        }}
      >
        <HoveredButton onClick={onViewAllClick} borderRadius="1rem" text="VIEW ALL"
          customStyle={{ fontSize: "1.5rem", color: "#C9B083" }}
          borderHeight="4vh" borderWidth="14rem"
          textStyle={{
            fontSize: "1.2rem",
            color: "#C9B083",
            height: "4vh",
            // marginBottom: 0,
          }} />
      </div>}
    </div>
  );
};
