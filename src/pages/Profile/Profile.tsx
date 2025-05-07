import "../../sass/pages/profile.scss";
import richa from "../../assets/images/profile/richa.jpg";
import Cluster from "../../components/Cluster";
import ScrollReveal from "../../components/ScrollReveal";

import ProfileDesc from "./ProfileDesc";
import { InstaRow } from "../campaigns/InstaRow";
import richa_grid from "../../assets/images/profile/profile_journey_banner.png";
import AnimatedContent from "../../components/AnimatedContent";
// import GridDistortion from "../../components/GridDistortion";
import GradientText from "../../components/GradientText";
import { SplitText } from "../../components/SplitText";
import GridDistortion from "../../components/GridDistortion";
import richa_intro from "../../assets/images/profile_contact_intro.png"

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/profile/collage/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Profile = (): React.JSX.Element => {
  return (
    <div className="profile">
      <GridDistortion
        imageSrc={richa_intro}
        grid={100}
        mouse={0.04}
        strength={0.8}
        relaxation={0.8}
        className="profile--heading-container"
      />
      {/* <div className="profile--heading-container"> */}
      <SplitText
        text="PROFILE"
        className="profile--heading-container-text"
      // textAlign="center"
      // delay={0.2}
      />
      {/* </div> */}
      <AnimatedContent
        config={
          {
            tension: 40,
            friction: 25
          }
        }
        className="profile--richaImg">
        <img src={richa} />
      </AnimatedContent>
      <GradientText
        animationSpeed={2} className="profile--richaName">RICHA GOYAL SIKRI</GradientText>
      <ProfileDesc />
      <GradientText
        animationSpeed={2}
        className="profile--richaEnthusiast">
        From A Travel
        <br />
        Enthusiast
        <br />
        to A Gemstone Storyteller
      </GradientText>
      <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={0}
        blurStrength={4}
        textClassName="campaigns-richa--p"
        addMargin={"100px 0"}
      >
        A connoisseur of gems and jewellery (and given her tourism background),
        Richa started curating and executing 'Gem Journeys' to mines,
        manufacturing hubs, artist studios, and museums in 2014. The objective:
        to learn and become a more discerning collector. The success of her
        first trip led to more with gem-enthusiasts from around the world who
        joined her adventures.
      </ScrollReveal>
      <div className="profile--journeyCollage">
        {images.map((img, i) => (
          // <AnimatedContent
          //   className="profile--journeyCollage--${i + 1}"
          // >
          <img
            key={i}
            src={img}
            alt={`journey_${i + 1}`}
            className={`profile--journeyCollage--${i + 1}`}
          />
          // </AnimatedContent>
        ))}
      </div>
      <GradientText
        animationSpeed={2}
        className="profile--journeyTitle">
        <p>AND THE</p>
        <p> JOURNEY BEGAN</p>
      </GradientText>
      <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={0}
        blurStrength={4}
        textClassName="campaigns-richa--p"
        addMargin={"50px 0 120px 0"}
      >
        Laterally, she began researching jewelry design history, enrolled in a
        GIA course, documenting her bespoke experiences and learnings on
        Instagram in 2017. Her efforts led to organic, content driven growth,
        fetching high scores on social media audits, and a curated audience of
        ~64,800 on Insta. Her style of education via storytelling garnered
        interest, and engagement for content creation with key press and
        industry stakeholders. Notable ones include, Gemfields, Robb Report, Art
        Science Museum (Singapore), Rapaport magazine, Vogue, World Emerald
        Symposium (Colombia), Natural Diamond Council.
      </ScrollReveal>

      <div className="profile--journey-container">
        {/* <GridDistortion
          imageSrc={richa_grid}
          grid={100}
          mouse={1}
          strength={1}
          relaxation={0.9}
        /> */}

        <InstaRow
          style={{ position: "absolute", bottom: "-50%", left: "5%", margin: "6.5rem auto", justifyContent: "space-between", width: "90%" }}
          imageStyle={{ marginBottom: "4rem ", height: "inherit", padding: 0 }} />
      </div>

      <GradientText
        animationSpeed={2}
        className="profile--researchTitle">
        <p>Research-led</p>
        <p>Writing, Education</p>
        <p>& Storytelling</p>
      </GradientText>

      <div className="profile--outro">
        <ScrollReveal
          baseOpacity={0.1}
          enableBlur={true}
          baseRotation={0}
          blurStrength={4}
          textClassName="campaigns-richa--p"
          addMargin={"100px"}
        >
          In 2020, Richa was commissioned by coloured gemstone mining and
          marketing firm, Gemfields to research and write a collection of 24 short
          adventure stories based on actual events related to coloured stones from
          Africa. The Book - No Stone Unturned: the hunt for African gems - was
          published in June 2024 and is available for purchase globally via online
          retailers like Amazon, Barnes & Noble, WH Smith, Kinokuniya Books, Take
          A Lot, to name a few. Her efforts led to organic, content driven
          growth, fetching high scores on social media audits, and a significant,
          engaged audience.
        </ScrollReveal>

      </div>
    </div>
  );
};