import { useEffect, useRef } from "react";
import ScrollReveal from "../../components/ScrollReveal";

export const ProfileDesc = () => {
  const richaDescRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = richaDescRef.current;
    if (!el) return;

    const handleScroll = () => {
      const img1 = document.querySelector(
        ".profile--richaDesc--img.img1"
      ) as HTMLElement | null;

      const imageHeight = img1?.offsetHeight as number;

      // modulus by image heigth so that for next image value starts from 0
      const imageScroll = el.scrollTop % imageHeight;

      const zoom = imageScroll / 150 + 100;

      if (img1) {
        img1.style.backgroundSize = `${zoom}%`;
      }

      // start second image zoom when first image is out of view
      if (el.scrollTop > imageHeight) {
        const img2 = document.querySelector(
          ".profile--richaDesc--img.img2"
        ) as HTMLElement | null;

        if (img2) {
          img2.style.backgroundSize = `${zoom}%`;
        }
      }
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
        // textClassName="campaigns-richa--p"
        // addMarginVertical={"200px"}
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
        <p>
        </p>
      </div>
      <div className="profile--richaDesc--img img1"></div>
      <div className="profile--richaDesc--img img2"></div>
      <div className="profile--richaDesc--img img3" style={{ maxHeight: "50vh" }}></div>
    </div>
  );
};

export default ProfileDesc;
