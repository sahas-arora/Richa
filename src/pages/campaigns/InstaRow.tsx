import React from "react";

import instaImage_1 from "../../assets/images/campaigns/instaReels/dc_instaReel-1.png"
import instaImage_2 from "../../assets/images/campaigns/instaReels/dc_instaReel-2.png"
import instaImage_3 from "../../assets/images/campaigns/instaReels/dc_instaReel-3.png"
import instaImage_4 from "../../assets/images/campaigns/instaReels/dc_instaReel-4.png"

const instaImages = [
    instaImage_1,
    instaImage_2,
    instaImage_3,
    instaImage_4,
]


export const InstaRow = () => {
    return (
        <div className="dc-insta-row-1">
            {
                instaImages.map((img, i) => (
                    <img key={i} src={img} className="dc-insta-image" />
                ))
            }
        </div>
    )
}