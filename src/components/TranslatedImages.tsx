import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import img_1 from "../assets/images/campaigns/DC_1.png";
import img_2 from "../assets/images/campaigns/DC_2.png";
import img_3 from "../assets/images/campaigns/DC_3.png";
import img_4 from "../assets/images/campaigns/DC_4.png";

import "../sass/abstract/campaignSplash.scss";

gsap.registerPlugin(ScrollTrigger);

export const CampaignSplash = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const images = containerRef.current?.querySelectorAll(".campaign-image");

    images?.forEach((img) => {
      const xMove = (Math.random() - 0.5) * 800; // Random x movement
      const yMove = (Math.random() - 0.5) * 800; // Random y movement

      gsap.to(img, {
        x: xMove,
        y: yMove,
        opacity: 0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          // markers: true, // enable if you want to debug
        }
      });
    });
  }, []);

  return (
        <div className="composition">
            <img
                alt="Photo 1"
                className="composition__photo composition__photo--p1"
                src={img_1} 
            />

            <img 
                alt="Photo 2"
                className="composition__photo composition__photo--p2"
                src={img_2}
            />

            <img 
                alt="Photo 3"
                className="composition__photo composition__photo--p3"
                src={img_3}
            />

            <img 
                alt="Photo 3"
                className="composition__photo composition__photo--p4"
                src={img_4}
                />
        </div>
    )
};
