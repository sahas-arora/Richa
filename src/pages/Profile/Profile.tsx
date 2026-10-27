import "../../sass/pages/profile.scss";
import richa from "../../assets/images/profile/richa_profile.webp";
import ProfileDesc from "./ProfileDesc";
import AnimatedContent from "../../components/AnimatedContent";
import GradientText from "../../components/GradientText";
import { SplitText } from "../../components/SplitText";
import Cluster from "../../components/Cluster";
import { HoveredButton } from "../../components/HoveredButton";
import { useNavigate } from "react-router-dom";
import richa_profile_outro_mobile from "../../assets/images/profile/richa_profile_mobile_researchLed.png";
import richa_profile_outro_desktop from "../../assets/images/profile/richa_profile_desktop_researchLed.png";
import img1 from "../../assets/images/profile/collage/1.png";
import img2 from "../../assets/images/profile/collage/2.png";
import img3 from "../../assets/images/profile/collage/3.png";
import img5 from "../../assets/images/profile/collage/5.png";
import cursorImg from "../../assets/images/Cursor.png";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { useMemo } from "react";
import Sticky from "../../components/Sticky";


const images = [img1, img2, img3, "", img5];


export const Profile = (): React.JSX.Element => {
  const navigate = useNavigate();
  const { width } = useWindowDimensions();

  const richa_outro_photo = useMemo(() => width > 600 ? richa_profile_outro_desktop : richa_profile_outro_mobile, [width]);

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
          zIndex: 3
        },
        {
          marginBottom: "2rem",
          top: "9vh",
          left: "30%",
          width: "44rem",
          zIndex: 1
        },
        {
          width: "44rem",
          left: "30%",
          bottom: "4vh",
          zIndex: 5
        },
        {

        },
        {
          top: "31.5vh",
          right: "4vw",
          width: "34rem",
          zIndex: 3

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
      }}
        className="profile--heading-container">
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
            Writer, Journalist, Gemologist, Author, {width < 600 && <br />} Digital Storyteller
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
      <div style={{
        width: "90%",
        margin: width > 600 ? "-1.5rem auto 2rem auto" : "1rem auto",
        padding: "1rem 0 2rem 0",
        display: "flex",
        justifyContent: "center",
        borderBottom: "1px solid #808080"
      }}>
        <HoveredButton

          onClick={() => window.open("https://thecapitalyst.co/luxury-journalist-gemologist-richa-goyal-sikri-i-am-always-looking-for-life-in-a-stone-on-finding-character-beyond-the-surface/")}
          buttonStyle={{
            fontSize: width < 600 ? "1.2rem" : "1.5rem",
          }}
          text="IN CONVERSATION"
          initialTextPosition="center"
          borderWidth="18rem"
          borderHeight="3rem"
          textStyle={{
            textAlign: "center",
            fontSize: width < 600 ? "1.5rem" : "1.5rem",
            color: "#C9B083",
            height: "3rem",
          }}
        />
      </div>

      {renderCluster}

      {/* 
      <Sticky
        image={richa_journeyBegan_photo}
        heading={"WHERE THE JOURNEY BEGAN"}
        text={
          width > 600
            ?
            "Her journey in the gem and jewellery sector began in 2018 when after spending 20 years in various leadership positions within the travel and tourism industry (her last role as Executive Director for STIC Travel Group), she decided to pursue a second career as a writer, journalist and storyteller. The career switch was the result of her experiences and learnings visiting gem mines and manufacturing centres, which started in 2014."
            :
            <>
              <p>
                Her journey in the gem and jewellery sector began in 2018 when after spending 20 years in various leadership positions within the travel and tourism industry (her last role as Executive Director for STIC Travel Group), she decided to pursue a second career as a writer, journalist and storyteller. The career switch was the result of her experiences and learnings visiting gem mines and manufacturing centres, which started in 2014.</p>
            </>
        }
      /> */}

      {/* {width < 600 && (
        <ImageCarousel images={flipper3} />
      )
      } */}

      {width > 600 && <div style={{ height: "5vh" }} />}


      <Sticky
        reducePadding={width < 600 ? true : false}
        image={richa_outro_photo}
        heading={
          <>
            WHERE THE JOURNEY BEGAN
          </>
        }
        text={
          <>
            <>
              Her journey in the gem and jewellery sector began in 2018 when after spending 20 years in various leadership positions within the travel and tourism industry (her last role as Executive Director for STIC Travel Group), she decided to pursue a second career as a writer, journalist and storyteller. The career switch was the result of her experiences and learnings visiting gem mines and manufacturing centres, which started in 2014.
              Richa's distinctive style of edutainment combines her training as a marketeer with her skills in digital storytelling, research, and communication, to deliver custom campaigns for gem and jewellery brands around the world.
            </>
          </>
        }
      />


      <div style={{
        width: "90%",
        margin: width > 600 ? "-1.5rem auto 2rem auto" : "1rem auto",
        padding: "1rem 0 2rem 0",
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
            fontSize: width < 600 ? "1.5rem" : "1.5rem",
            color: "#C9B083",
            height: "3rem",
          }}
        />
      </div>
    </div >
  );
};
