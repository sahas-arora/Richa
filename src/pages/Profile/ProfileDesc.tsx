import { useEffect, useRef } from "react";
import ScrollReveal from "../../components/ScrollReveal";
import img1 from "../../assets/images/profile/enthu.jpg";
import img2 from "../../assets/images/profile/enthu2.jpg";
import "../../sass/pages/profile.scss";

export const ProfileDesc = () => {
  const richaDescRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = richaDescRef.current;
    if (!el) return;

    const handleScroll = () => {
      const img1 = document.querySelector(
        ".img1"
      ) as HTMLElement | null;

      const imageHeight = img1?.offsetHeight as number;

      // modulus by image heigth so that for next image value starts from 0
      const imageScroll = el.scrollTop % imageHeight;

      const zoom = imageScroll / 1000;
      console.log("zoom !!: ", zoom / 100);

      if (img1) {
        img1.style.transform = `
        translate3d(0px, 0px, 0px) 
        scale3d(${zoom}, ${zoom}, ${zoom}) 
        rotateX(0deg) 
        rotateY(0deg) 
        rotateZ(0deg) 
        skew(0deg, 0deg)
      `;
        // img1.style.scale = `${zoom}$`
      }

      // start second image zoom when first image is out of view
      // if (el.scrollTop > imageHeight) {
      //   const img2 = document.querySelector(
      //     ".img2"
      //   ) as HTMLElement | null;

      //   const imageHeight2 = img2?.offsetHeight as number;
      //   const imageScroll2 = el.scrollTop % imageHeight2 + 1000;

      //   const zoom2 = imageScroll2 / 100 + 100;


      //   if (img2) {
      //     img2.style.backgroundSize = `${zoom2}%`;
      //   }
      // }
    };

    el.addEventListener("scroll", handleScroll);

    return () => {
      el.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="profile--richaDesc" ref={richaDescRef}>
      <div className="profile--richaDesc--content">
        <ScrollReveal
          baseOpacity={0.1}
          enableBlur={true}
          baseRotation={0}
          blurStrength={4}
        >
          Richa began her career in the travel and tourism industry, spending
          over two decades as a second-generation entrepreneur, in one of Asia's
          largest companies in aviation, and luxury travel, STIC Travel Group.
          An MBA with a specialisation in marketing, her work involved
          conceptualising and executing business plans for brands STIC
          exclusively managed in India, like Virgin Atlantic Airways, Holland
          America Cruises, United Airlines, Wyndham Hotels & Resorts to name a
          few.
        </ScrollReveal>
        <br />

      </div>
      <div className="profile--richaDesc--img">
        <img src={img1} className="img1" />
      </div>
      <div className="profile--richaDesc--img">
        <img src={img2} className="img2" />

      </div>
      {/* <div className="profile--richaDesc--img img3" style={{ maxHeight: "50vh" }}></div> */}
    </div>
  );
};

export default ProfileDesc;
