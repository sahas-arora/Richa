import { useEffect, useRef, useState } from "react";
import richa from "../../assets/images/profile/richa.jpg";

import "../../sass/pages/profile.scss";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/profile/collage/*.jpg",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Profile = (): React.JSX.Element => {
  const richaDescRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = richaDescRef.current;
    if (!el) return;

    const handleScroll = () => {
      const img1 = document.querySelector(
        ".profile--richaDesc--img.img1"
      ) as HTMLElement | null;

      const imageHeight = img1?.offsetHeight as number;

      const imageScroll = el.scrollTop % imageHeight;

      const zoom = imageScroll / 100 + 100;

      if (img1) {
        img1.style.backgroundSize = `${zoom}%`;
      }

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
    <div className="profile">
      <div className="profile--heading">
        <h1>PROFILE</h1>
      </div>
      <div className="profile--richaImg">
        <img src={richa} />
      </div>
      <div className="profile--richaName">RICHA GOYAL SIKRI</div>
      <div className="profile--richaDesc" ref={richaDescRef}>
        <div className="profile--richaDesc--content">
          <p>
            Richa began her career in the travel and tourism industry, spending
            over two decades as a second-generation entrepreneur, in one of
            Asia’s largest companies in aviation, and luxury travel, STIC Travel
            Group.
          </p>
          <br />
          <p>
            An MBA with a specialisation in marketing, her work involved
            conceptualising and executing business plans for brands STIC
            exclusively managed in India, like Virgin Atlantic Airways, Holland
            America Cruises, United Airlines, Wyndham Hotels & Resorts to name a
            few.
          </p>
        </div>
        <div className="profile--richaDesc--img img1"></div>
        <div className="profile--richaDesc--img img2"></div>
        <div className="profile--richaDesc--img img3"></div>
      </div>
      <div className="profile--richaEnthusiast">
        From A Travel Enthusiast to A Gemstone Storyteller
      </div>
      <div className="profile--richaEnthusiastDesc">
        A connoisseur of gems and jewellery (and given her tourism background),
        Richa started curating and executing ‘Gem Journeys’ to mines,
        manufacturing hubs, artist studios, and museums in 2014. The objective:
        to learn and become a more discerning collector. The success of her
        first trip led to more with gem-enthusiasts from around the world who
        joined her adventures.
      </div>
      <div className="profile--journeyCollage">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`journey_${i + 1}`}
            className={`profile--journeyCollage--${i + 1}`}
          />
        ))}
      </div>
      <div className="profile--jouneryTitle">
        <p>AND THE</p>
        <p> JOURNEY BEGAN</p>
      </div>
      <div className="profile--jouneryDesc">
        Laterally, she began researching jewelry design history, enrolled in a
        GIA course, documenting her bespoke experiences and learnings on
        Instagram in 2017. Her efforts led to organic, content driven growth,
        fetching high scores on social media audits, and a curated audience of
        ~64,800 on Insta. Her style of education via storytelling garnered
        interest, and engagement for content creation with key press and
        industry stakeholders. Notable ones include, Gemfields, Robb Report, Art
        Science Museum (Singapore), Rapaport magazine, Vogue, World Emerald
        Symposium (Colombia), Natural Diamond Council.
      </div>
      <div className="profile--researchTitle">
        <p>Research-led</p>
        <p>Writing, Education &</p>
        <p>Storytelling</p>
      </div>
      <div className="profile--researchDesc">
         In 2020, Richa was commissioned by coloured gemstone mining and
        marketing firm, Gemfields to research and write a collection of 24 short
        adventure stories based on actual events related to coloured stones from
        Africa. The Book - No Stone Unturned: the hunt for African gems - was
        published in June 2024 and is available for purchase globally via online
        retailers like Amazon, Barnes & Noble, WH Smith, Kinokuniya Books, Take
        A Lot, to name a few.  Her efforts led to organic, content driven
        growth, fetching high scores on social media audits, and a significant,
        engaged audience. 
      </div>
    </div>
  );
};
