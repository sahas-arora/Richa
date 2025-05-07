import React, { CSSProperties } from "react";

import instaImage_1 from "../../assets/images/campaigns/instaReels/dc_instaReel-1.png";
import instaImage_2 from "../../assets/images/campaigns/instaReels/dc_instaReel-2.png";
import instaImage_3 from "../../assets/images/campaigns/instaReels/dc_instaReel-3.png";
import instaImage_4 from "../../assets/images/campaigns/instaReels/dc_instaReel-4.png";
import AnimatedContent from "../../components/AnimatedContent";

const instaImages = [instaImage_1, instaImage_2, instaImage_3, instaImage_4];

export const InstaRow = ({
  style,
  imageStyle,
}: {
  style?: CSSProperties;
  imageStyle?: CSSProperties;
}) => {
  return (
    // <AnimatedContent

    //   className="dc-insta-row-1">
    <div className="dc-insta-row-1" style={style ?? {}}>
      {instaImages.map((img, i) => (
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
      ))}
    </div>

    // </AnimatedContent>
  );
};
