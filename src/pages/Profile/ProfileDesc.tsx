import { useEffect, useRef } from "react";
import ScrollReveal from "../../components/ScrollReveal";
import img1 from "../../assets/images/profile/enthu.jpg";
import img2 from "../../assets/images/profile/enthu2.jpg";
// import "../../sass/pages/profile.scss";

export const ProfileDesc = () => {
  // const richaDescRef = useRef<HTMLDivElement>(null);

  // useEffect(() => {
  //   const el = richaDescRef.current;
  //   if (!el) return;

  //   const handleScroll = () => {
  //     const images = document.querySelectorAll(".img1") as NodeListOf<HTMLElement>;
  //     if (!images.length) return;

  //     const scrollTop = el.scrollTop;
  //     const windowHeight = window.innerHeight;

  //     images.forEach((img, index) => {
  //       const imgTop = img.offsetTop;
  //       const imgHeight = img.offsetHeight;

  //       const scrollPosition = scrollTop + windowHeight; // bottom of viewport

  //       // Only do something if the image is in view
  //       if (scrollPosition > imgTop && scrollTop < imgTop + imgHeight) {
  //         const progress = Math.min(
  //           Math.max((scrollTop - imgTop + windowHeight / 2) / imgHeight, 0),
  //           1
  //         );

  //         const scaleValue = 1 + progress * 0.2;

  //         console.log("Scale value : ", scaleValue);


  //         img.style.transform = `
  //           translate3d(0px, 0px, 0px) 
  //           scale3d(${scaleValue}, ${scaleValue}, 1) 
  //           rotateX(0deg) 
  //           rotateY(0deg) 
  //           rotateZ(0deg) 
  //           skew(0deg, 0deg)
  //         `;
  //       } else {
  //         // Reset scale when out of view
  //         img.style.transform = `
  //           translate3d(0px, 0px, 0px) 
  //           scale3d(1, 1, 1) 
  //           rotateX(0deg) 
  //           rotateY(0deg) 
  //           rotateZ(0deg) 
  //           skew(0deg, 0deg)
  //         `;
  //       }
  //     });
  //   };

  //   // const handleScroll = () => {
  //   //   const img1 = document.querySelector(
  //   //     ".img1"
  //   //   ) as HTMLElement | null;

  //   //   const imageHeight = img1.offsetHeight;
  //   //   const imageScroll = el.scrollTop;

  //   //   // Normalize scroll progress within 0 to 1 for each image height
  //   //   const progress = (imageScroll % imageHeight) / imageHeight;

  //   //   // Map progress (0 → 1) to scale (1 → 1.2)
  //   //   const scaleValue = 1 + progress * 0.2;
  //   //   if (img1) {
  //   //     img1.style.transform = `
  //   //     translate3d(0px, 0px, 0px) 
  //   //     scale3d(${scaleValue}, ${scaleValue}, 1) 
  //   //     rotateX(0deg) 
  //   //     rotateY(0deg) 
  //   //     rotateZ(0deg) 
  //   //     skew(0deg, 0deg)
  //   //   `;

  //   //   }

  //   //   // start second image zoom when first image is out of view
  //   //   // if (el.scrollTop > imageHeight) {
  //   //   //   const img2 = document.querySelector(
  //   //   //     ".img2"
  //   //   //   ) as HTMLElement | null;

  //   //   //   const imageHeight2 = img2?.offsetHeight as number;
  //   //   //   const imageScroll2 = el.scrollTop / imageHeight2 % 1000;

  //   //   //   const zoom2 = imageScroll2 / 100 + 100;


  //   //   //   if (img2) {
  //   //   //     img2.style.transform = `
  //   //   //     translate3d(0px, 0px, 0px) 
  //   //   //     scale3d(${imageScroll2}, ${imageScroll2}, ${imageScroll2}) 
  //   //   //     rotateX(0deg) 
  //   //   //     rotateY(0deg) 
  //   //   //     rotateZ(0deg) 
  //   //   //     skew(0deg, 0deg)
  //   //   //   `;
  //   //   //   }
  //   //   // }
  //   // };

  //   el.addEventListener("scroll", handleScroll);

  //   return () => {
  //     el.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  return (
    <div className="profile--richaDesc">
      {/* <div className="profile--richaDesc--content"> */}
      <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={0}
        blurStrength={4}
        containerClassName="profile--richaDesc--content"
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

      {/* </div> */}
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