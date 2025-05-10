import React, { CSSProperties, useMemo } from "react";

import instaImage_1 from "../../assets/images/campaigns/instaReels/dc_instaReel-1.png";
import instaImage_2 from "../../assets/images/campaigns/instaReels/dc_instaReel-2.png";
import instaImage_3 from "../../assets/images/campaigns/instaReels/dc_instaReel-3.png";
import instaImage_4 from "../../assets/images/campaigns/instaReels/dc_instaReel-4.png";
import AnimatedContent from "../../components/AnimatedContent";

const instaImages = [instaImage_1, instaImage_2, instaImage_3, instaImage_4];



export const InstaRow = ({
  style,
  imageStyle,
  images
}: {
  style?: CSSProperties;
  imageStyle?: CSSProperties;
  images?: string[]
}) => {


  const renderImageRow = useMemo(() => {
    return images ? images.map((img, i) => (
      <AnimatedContent
        delay={i * 500}
        reverse={i % 2 === 0}
      >
        <img
          key={i}
          src={img}
          style={imageStyle ?? {}}
          className="dc-insta-image"
        />

      </AnimatedContent>
    )) : instaImages.map((img, i) => (
      <AnimatedContent
        delay={i * 500}
        reverse={i % 2 === 0}
      >
        <img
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
      {renderImageRow}
    </div>
  );
};
