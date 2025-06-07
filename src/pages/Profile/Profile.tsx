import "../../sass/pages/profile.scss";
import richa from "../../assets/images/profile/richa_profile.png";
import ScrollReveal from "../../components/ScrollReveal";
import ProfileDesc from "./ProfileDesc";
import AnimatedContent from "../../components/AnimatedContent";
import GradientText from "../../components/GradientText";
import { SplitText } from "../../components/SplitText";
import Cluster from "../../components/Cluster";
import { HoveredButton } from "../../components/HoveredButton";
import { useNavigate } from "react-router-dom";
import journeyBegan from "../../assets/images/profile/richa_goyal_diamond.png";
import richa_profile_outro from "../../assets/images/profile/richa_goyal_sikri_profile_outro.png";
import img1 from "../../assets/images/profile/collage/1.png";
import img2 from "../../assets/images/profile/collage/7.png";
import img3 from "../../assets/images/profile/collage/6.png";
import img4 from "../../assets/images/profile/collage/7.png";
import img5 from "../../assets/images/profile/collage/5.png";
import cursorImg from "../../assets/images/Cursor.png";

const images = [img1, img2, img3, img4, img5];

export const Profile = (): React.JSX.Element => {
  const navigate = useNavigate();

  return (
    <div
      className="profile">
      <div style={{
        cursor: `url(${cursorImg}) 16 16, auto`
      }} className="profile--heading-container">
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
      <p
        // className="intro-container-sub-heading-sub"
        style={{ margin: "0 auto", textAlign: "center", fontSize: "1.6rem" }}

      >
        <AnimatedContent
          distance={20}
          direction="vertical"
          reverse={false}
          config={{ tension: 80, friction: 20 }}
          initialOpacity={0}
          animateOpacity
          scale={1}
          threshold={0.2}
          delay={500}
          className="header-colour-3"
        >
          Specialising in Gemstones, Diamonds, Vintage
          <br />
          and Contemporary Jewellery.
        </AnimatedContent>
      </p>
      <ProfileDesc />
      <Cluster
        clusterStyle={{
          marginTop: "5rem",
          marginBottom: "5rem"
        }}
        imageStyles={
          [
            {
            },
            {
              top: "3rem",
              left: "25%"
            },
            {
              width: "325px",
              left: "40%",
              scale: "1.5",
              zIndex: 3,
            },
            {
              width: "0px"
            },
            {
              top: "30%",
              zIndex: 2
            }
          ]
        }
        images={images}
        width="80vw"
        height="90vh"
      />

      <div className="profile--richaDesc">
        <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur={true}
            baseRotation={0}
            blurStrength={4}
            textClassName="campaigns-richa--p"
            addMargin="10rem 0 15rem 0"
            containerClassName="profile--richaDesc--content"
          >
            <GradientText style={{
              lineHeight: 1.2,
              marginBottom: "2rem"
            }} animationSpeed={2} className="profile--richaEnthusiast">
              AND THE JOURNEY BEGAN
            </GradientText>
            Laterally, she began researching jewelry design history, enrolled in a
            GIA course, documenting her bespoke experiences and learnings on
            Instagram in 2017. Her efforts led to organic, content driven growth,
            fetching high scores on social media audits, and a curated audience of
            ~100,000 on Insta. Her style of education via storytelling garnered
            interest, and engagement for content creation with key press and
            industry stakeholders. Notable ones include, Gemfields, Robb Report,
            Art Science Museum (Singapore), Rapaport magazine, Vogue, World
            Emerald Symposium (Colombia), Natural Diamond Council.
          </ScrollReveal>
          <div className="profile--richaDesc--img">
            <img src={journeyBegan} className="img2"
              style={{
                filter: "brightness(30%)"
              }}
            />
          </div>
        </div>
      </div>

      <div className="profile--richaDesc">
        <div className="profile--richaDesc--content-wrapper" style={{ zIndex: 1000 }}>
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur={true}
            baseRotation={0}
            blurStrength={4}
            textClassName="campaigns-richa--p"
            addMargin="10rem 0 15rem 0"
            containerClassName="profile--richaDesc--content"
          >
            <GradientText style={{
              lineHeight: 1.2,
              marginBottom: "2rem"
            }} animationSpeed={2} className="profile--richaEnthusiast">
              Research-led Writing,
              <br />
              education & Storytelling
            </GradientText>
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
          <div className="profile--richaDesc--img">
            <img src={richa_profile_outro} className="img2"
              style={{
              }}
            />
          </div>
        </div>
      </div>

      <div style={{
        width: "90%",
        margin: "1rem auto",
        paddingBottom: "1rem",
        display: "flex",
        justifyContent: "flex-start",
        borderBottom: "1px solid #808080"
      }}>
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
          textStyle={{
            fontSize: "1.2rem",
            color: "#C9B083",
            height: "3rem",
          }}
        />
      </div>
    </div >
  );
};
