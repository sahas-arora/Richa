import img1 from "../../assets/images/profile/enthu.png";
import img2 from "../../assets/images/profile/enthu2.png";
import { MobileImgOnText } from "../../components/mobile/MobileImgOnText";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import mobile_img_1 from "../../assets/images/profile/mobileMini/1.png"
import mobile_img_2 from "../../assets/images/profile/mobileMini/2.png"
import mobile_img_3 from "../../assets/images/profile/mobileMini/3.png"
import AnimatedContent from "../../components/AnimatedContent";

export const ProfileDesc = () => {
  const { width } = useWindowDimensions();


  return (
    <>
      <MobileImgOnText
        id="profile-career"
        imgHeight={width < 600 ? "45rem" : "60rem"}
        brightness={true}
        brightnessValue="80%"
        img={img1}
        text={width > 600 ? "Richa began her career in the travel and tourism industry, spending over two decades as a second-generation entrepreneur, in one of Asia's largest companies in aviation, and luxury travel, STIC Travel Group.               An MBA with a specialisation in marketing, her work involved conceptualising and executing business plans for brands STIC exclusively managed in India, like Virgin Atlantic Airways, Holland America Cruises, United Airlines, Wyndham Hotels & Resorts to name a few." :
          <>
            <p>
              Richa began her career in the travel and tourism industry, spending over two decades as a second-generation entrepreneur, in one of Asia's largest companies in aviation, and luxury travel, STIC Travel Group.
            </p>
            <br />
            <p>
              An MBA with a specialisation in marketing, her work involved conceptualising and executing business plans for brands STIC exclusively managed in India, like Virgin Atlantic Airways, Holland America Cruises, United Airlines, Wyndham Hotels & Resorts to name a few.
            </p>
          </>
        }
      />

      {width < 600 && (
        <AnimatedContent
          delay={0}
          config={{
            tension: 60,
            friction: 20,
          }}
          distance={50}
        >
          <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column", gap: "3rem" }}>
            <img src={mobile_img_1} />
            <img src={mobile_img_2} />
          </div>
        </AnimatedContent>
      )
      }

      <MobileImgOnText
        id="gemstone-storyteller"
        brightness={false}
        img={img2}
        imgHeight={width < 600 ? "45rem" : "60rem"}
        heading={<>
          From A Travel Enthusiast
          <br />
          to A Gemstone Storyteller
        </>}
        text="A connoisseur of gems and jewellery (and given her tourism background), Richa started curating and executing 'Gem Journeys' to mines, manufacturing hubs, artist studios, and museums in 2014. The objective: to learn and become a more discerning collector. The success of her first trip led to more with gem-enthusiasts from around the world who joined her adventures."
      />

      {width < 600 && (
        <div style={{ padding: "0 3rem", width: "100%", display: "flex", flexDirection: "column", gap: "3rem" }}>
          <img src={mobile_img_3} />
        </div>
      )
      }
    </>
  );
};

export default ProfileDesc;