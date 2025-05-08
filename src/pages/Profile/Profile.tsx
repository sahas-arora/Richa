import "../../sass/pages/profile.scss";
import richa from "../../assets/images/profile/richa.jpg";
import ScrollReveal from "../../components/ScrollReveal";

import ProfileDesc from "./ProfileDesc";
import { InstaRow } from "../campaigns/InstaRow";
import AnimatedContent from "../../components/AnimatedContent";
// import GridDistortion from "../../components/GridDistortion";
import GradientText from "../../components/GradientText";
import { SplitText } from "../../components/SplitText";
import Cluster from "../../components/Cluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/profile/collage/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Profile = (): React.JSX.Element => {
  return (
    <div className="profile">
      <div className="profile--heading-container">
        <SplitText
          text="PROFILE"
          className="profile--heading-container-text"
        />
      </div>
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
        addMargin={"50px 0"}
      >
        A connoisseur of gems and jewellery (and given her tourism background),
        Richa started curating and executing 'Gem Journeys' to mines,
        manufacturing hubs, artist studios, and museums in 2014. The objective:
        to learn and become a more discerning collector. The success of her
        first trip led to more with gem-enthusiasts from around the world who
        joined her adventures.
      </ScrollReveal>
      <div style={{ width: "80vw", margin: "0 auto" }}>
        <Cluster images={images} lockOffset="15vh" width="80vw" height="70vh" />
      </div>

    </div>
  );
};