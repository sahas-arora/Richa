import "../../sass/pages/profile.scss";
import richa from "../../assets/images/profile/richa_profile.webp";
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
import img2 from "../../assets/images/profile/collage/2.png";
import img3 from "../../assets/images/profile/collage/3.png";
import img5 from "../../assets/images/profile/collage/5.png";
import cursorImg from "../../assets/images/Cursor.png";
import { MobileImgOnText } from "../../components/mobile/MobileImgOnText";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import mobile_img_4 from "../../assets/images/profile/mobileMini/4.png";
import { useMemo } from "react";

const images = [img1, img2, img3, "", img5];

export const Profile = (): React.JSX.Element => {
  const navigate = useNavigate();
  const { width } = useWindowDimensions();

  const renderCluster = useMemo(() => {
    if (width < 600) return null;
    return <Cluster
      clusterMargin="0 4rem 0 0"
      imageStyles={[
        {
          // top: "35%",
          top: "31.5vh",
          left: "4vw",
          // left: "5%",
          zIndex: 4
        },
        {
          marginBottom: "2rem",
          top: "9vh",
          left: "30%",
          width: "44rem"
        },
        {
          width: "44rem",
          left: "30%",
          bottom: "4vh",
        },
        {

        },
        {
          top: "31.5vh",
          right: "4vw",
          width: "34rem"
        },
      ]}
      images={images}
      width="100rem"
      height="65rem"
    />
  }, [width]);

  const profileCutoutImage = useMemo(() => {
    if (width > 600) return richa;
    return richa;
  }, [width]);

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
        <img src={profileCutoutImage} />
      </AnimatedContent>
      {width > 600 && <GradientText
        animationSpeed={2}
        style={{ alignSelf: "center", marginTop: "-3rem" }}
        className="profile--richaName"
      >
        RICHA GOYAL SIKRI
      </GradientText>}

      <div>

        <p
          id="mobile-intro-container-sub-heading"
          className={width > 600 && "intro-container-sub-heading"}
          style={{ margin: width > 600 && "-2rem auto 0 auto", textAlign: "center" }}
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
            className="header-colour-2-profile"
          >
            Journalist, Gemologist, Author, {width < 600 && <br />} Digital Storyteller
          </AnimatedContent>
        </p>

        <p
          id="mobile-intro-container-sub-heading"
          className={width > 600 && "intro-container-sub-heading"}
          style={{ margin: "1rem auto 0 auto", textAlign: "center" }}>
          <AnimatedContent
            distance={20}
            direction="vertical"
            reverse={false}
            config={{ tension: 80, friction: 20 }}
            initialOpacity={0}
            animateOpacity
            scale={1}
            threshold={0.2}
            delay={0}
            className="header-colour-3"
          >
            Specialising in Gemstones, Diamonds, {width < 600 && <br />} Vintage{" "}
            {width > 600 && <br />}
            and Contemporary Jewellery.
          </AnimatedContent>
        </p>
      </div>

      <ProfileDesc />

      {renderCluster}

      <MobileImgOnText
        id={"journey-began"}
        img={journeyBegan}
        brightness={true}
        brightnessValue={"20%"}
        imgHeight={width < 600 ? "50rem" : "60rem"}
        heading={"AND THE JOURNEY BEGAN"}
        text={width > 600 ? "Laterally, she began researching jewelry design history, enrolled in a GIA course, documenting her bespoke experiences and learnings on Instagram in 2017. Her efforts led to organic, content driven growth, fetching high scores on social media audits, and a curated audience of ~100,000 on Insta. Her style of education via storytelling garnered interest, and engagement for content creation with key press and industry stakeholders. Notable ones include, Gemfields, Robb Report, Art Science Museum (Singapore), Rapaport magazine, Vogue, World Emerald Symposium (Colombia), Natural Diamond Council." :
          <>
            <p>
              Laterally, she began researching jewelry design history, enrolled in a GIA course, documenting her bespoke experiences and learnings on Instagram in 2017. Her efforts led to organic, content driven growth, fetching high scores on social media audits, and a curated audience of ~100,000 on Insta.
            </p>
            <p>
              Her style of education via storytelling garnered interest, and engagement for content creation with key press and industry stakeholders. Notable ones include, Gemfields, Robb Report, Art Science Museum (Singapore), Rapaport magazine, Vogue, World Emerald Symposium (Colombia), Natural Diamond Council.
            </p>
          </>
        }
      />

      {width < 600 && (
        <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column", gap: "3rem" }}>
          <img src={mobile_img_4} />
        </div>
      )
      }

      <MobileImgOnText
        id={"research-led-writing"}
        img={richa_profile_outro}
        brightness={true}
        brightnessValue="120%"
        imgHeight={width < 600 ? "50rem" : "60rem"}
        heading={
          <>
            Research-led Writing,
            <br />
            education & Storytelling
          </>
        }
        text={
          <>
            In 2020, Richa was commissioned by coloured gemstone mining and marketing firm, Gemfields to research and write a collection of 24 short adventure stories based on actual events related to coloured stones from Africa. The Book - <span style={{ fontWeight: 500 }}>No Stone Unturned: the hunt for African gems</span> - was published in June 2024 and is available for purchase globally via online retailers like Amazon, Barnes & Noble, WH Smith, Kinokuniya Books, Take A Lot, to name a few. Her efforts led to organic, content driven growth, fetching high scores on social media audits, and a significant, engaged audience."
          </>
        }
      />


      <div style={{
        width: "90%",
        margin: width > 600 ? "-1.5rem auto 2rem auto" : "-1rem auto",
        paddingBottom: "1rem",
        display: "flex",
        justifyContent: "center",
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
          buttonStyle={{
            fontSize: width < 600 ? "1.2rem" : "1.5rem",
          }}
          text="THE BOOK"
          initialTextPosition="center"
          borderWidth="14rem"
          borderHeight="3rem"
          textStyle={{
            textAlign: "center",
            fontSize: width < 600 ? "1.2rem" : "1.5rem",
            color: "#C9B083",
            height: "3rem",
          }}
        />
      </div>
    </div >
  );
};
