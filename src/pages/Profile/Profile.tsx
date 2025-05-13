import "../../sass/pages/profile.scss";
import richa from "../../assets/images/profile/richa_profile.png";
import ScrollReveal from "../../components/ScrollReveal";

import ProfileDesc from "./ProfileDesc";
import { InstaRow } from "../campaigns/InstaRow";
import AnimatedContent from "../../components/AnimatedContent";
// import GridDistortion from "../../components/GridDistortion";
import GradientText from "../../components/GradientText";
import { SplitText } from "../../components/SplitText";
import Cluster from "../../components/Cluster";
import { HoveredButton } from "../../components/HoveredButton";
import { useNavigate } from "react-router-dom";
import diamond from "../../assets/images/profile/richa_goyal_diamond.png";
import journeyBegan from "../../assets/images/profile/richa_goyal_sikri_journey_img.png";
import { ContentWithBorder } from "../../components/ContentWithBorder";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/profile/collage/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Profile = (): React.JSX.Element => {
  const navigate = useNavigate();

  return (
    <div className="profile">
      <div className="profile--heading-container">
        <SplitText text="PROFILE" className="profile--heading-container-text" />
      </div>
      <AnimatedContent
        delay={0}
        config={{
          tension: 60,
          friction: 20,
        }}
        distance={50}
        className="profile--richaImg"
      >
        <img src={richa} />
      </AnimatedContent>
      <GradientText
        animationSpeed={2}
        style={{ alignSelf: "center", marginTop: "-3rem" }}
        className="profile--richaName"
      >
        RICHA GOYAL SIKRI
      </GradientText>
      <ProfileDesc />
      <GradientText animationSpeed={2} className="profile--richaEnthusiast">
        From A Travel Enthusiast
        <br />
        to A Gemstone Storyteller
      </GradientText>
      <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={0}
        blurStrength={4}
        textClassName="campaigns-richa--p"
        addMargin={"15rem 15vw"}
      >
        A connoisseur of gems and jewellery (and given her tourism background),
        Richa started curating and executing 'Gem Journeys' to mines,
        manufacturing hubs, artist studios, and museums in 2014. The objective:
        to learn and become a more discerning collector. The success of her
        first trip led to more with gem-enthusiasts from around the world who
        joined her adventures.
      </ScrollReveal>

      <Cluster
        clusterStyle={{}}
        revealStyle={{
          top: "10%",
        }}
        images={images}
        revealTop="50%"
        width="80vw"
        height="100vh"
        revealContent={
          <ContentWithBorder
            imageMargin="0px"
            borderWidth="95vw"
            borderRadius="5em"
            borderHeight="90vh"
            borderColor="#141414"
            borderThickness="0px"
          >
            <div
              className="profile--outro"
              style={{ backgroundImage: `url(${journeyBegan})` }}
            >
              <GradientText
                animationSpeed={2}
                style={{
                  backgroundRepeat: "no-repeat",
                  position: "absolute",
                  top: "40%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
                className="profile--journeyTitle"
              >
                <p>AND THE</p>
                <p> JOURNEY BEGAN</p>
              </GradientText>
            </div>
          </ContentWithBorder>
        }
      />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          padding: "20rem 0 10rem 0",
        }}
      >
        <ScrollReveal
          baseOpacity={0.1}
          enableBlur={true}
          baseRotation={0}
          blurStrength={4}
          textClassName="campaigns-richa--p"
          // textMargin="5rem auto 2rem auto"
          containerClassName="gradient-container"
          textStyle={{ zIndex: 1, width: "75%" }}
        >
          Laterally, she began researching jewelry design history, enrolled in a
          GIA course, documenting her bespoke experiences and learnings on
          Instagram in 2017. Her efforts led to organic, content driven growth,
          fetching high scores on social media audits, and a curated audience of
          ~64,800 on Insta. Her style of education via storytelling garnered
          interest, and engagement for content creation with key press and
          industry stakeholders. Notable ones include, Gemfields, Robb Report,
          Art Science Museum (Singapore), Rapaport magazine, Vogue, World
          Emerald Symposium (Colombia), Natural Diamond Council.
        </ScrollReveal>
      </div>

      <div style={{ width: "100vw" }}>
        <div
          className="profile--outro"
          style={{ backgroundImage: `url(${diamond})` }}
        ></div>
      </div>

      <div style={{ width: "100vw", textAlign: "center" }}>
        <GradientText
          animationSpeed={2}
          style={{
            width: "100%",
            backgroundRepeat: "no-repeat",
            textAlign: "center",
            padding: "3rem 0 4rem 0",
            marginTop: "-1rem",
          }}
          className="profile--journeyTitle"
        >
          <p>LATEST DIGITAL CAMPAIGNS</p>
        </GradientText>
        <InstaRow
          onViewAllClick={() =>
            window.open(
              "https://www.instagram.com/richagoyalsikri?igsh=MXdxMXNiMDgwMHZzbg=="
            )
          }
          viewAll
          style={{ width: "90%", justifyContent: "space-between" }}
          // style={{ position: "absolute", bottom: "-60%", left: "5%", margin: "0 auto", justifyContent: "space-between", width: "90%" }}
          imageStyle={{ marginBottom: "7rem", height: "inherit" }}
        />
      </div>

      <GradientText
        animationSpeed={2}
        className="profile--researchTitle"
        style={{ padding: "2rem" }}
      >
        <p>Research-led Writing,</p>
        <p>Education & Storytelling</p>
      </GradientText>

      <div style={{ width: "100vw" }}>
        <ContentWithBorder
          imageMargin="0px"
          borderWidth="95vw"
          borderRadius="5em"
          borderHeight="90vh"
          borderColor="#141414"
          borderThickness="0px"
        >
          <div
            className="profile--outro"
            style={{ backgroundImage: `url(${journeyBegan})` }}
          >
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={0}
              blurStrength={4}
              textClassName="campaigns-richa--p"
              textStyle={{
                paddingTop: "42.5vh",
                width: "80%",
              }}
            // addMargin={"16rem 15vw"}
            >
              In 2020, Richa was commissioned by coloured gemstone mining and
              marketing firm, Gemfields to research and write a collection of 24
              short adventure stories based on actual events related to coloured
              stones from Africa. The Book - No Stone Unturned: the hunt for
              African gems - was published in June 2024 and is available for
              purchase globally via online retailers like Amazon, Barnes & Noble,
              WH Smith, Kinokuniya Books, Take A Lot, to name a few. Her efforts
              led to organic, content driven growth, fetching high scores on
              social media audits, and a significant, engaged audience.
            </ScrollReveal>
          </div>

        </ContentWithBorder>

      </div >

      <div style={{ width: "90%", margin: "1rem auto 5rem auto", display: "flex", justifyContent: "flex-start", minHeight: "8vh", borderBottom: "1px solid #808080" }}>
        <HoveredButton
          onClick={() => {
            navigate("/book");
            window.scrollTo({
              top: 0,
              behavior: "instant",
            });
          }}
          text="THE BOOK"
          borderWidth="14rem"
          borderHeight="3rem"
          customStyle={{
            backgroundColor: "transparent",
            fontSize: "1.2rem",
            color: "#C9B083",
          }}
          textStyle={{
            fontSize: "1.2rem",
            color: "#C9B083",
            height: "3rem",
            marginBottom: 0,
          }}
        />
      </div>
    </div >
  );
};
