import CampaignHeader from "./CampaignHeader";
import { InstaRow } from "./InstaRow";
import { RichaProcesses } from "./RichaProcesses";
import ScrollReveal from "../../components/ScrollReveal";
import GradientText from "../../components/GradientText";
import AnimatedContent from "../../components/AnimatedContent";
import richa_cutout_dc from "../../assets/images/campaigns/richa_campaings_cutout.png";


export const DigitalCampaigns = () => {
  return (
    <div className="campaings-container">
      <CampaignHeader />
      <div className="campaigns-container-intro-info-container">
        <div className="campaigns-container-intro-info-container-p1" >
          <GradientText
            animationSpeed={2}
            // style={{ margin: "5.5rem auto 0 auto" }}
            style={{ padding: "4rem auto", margin: "0 auto", letterSpacing: "0.1rem", zIndex: 100 }}
          >
            DIGITAL CAMPAIGN
          </GradientText>
          <GradientText
            style={{ margin: "0 auto", paddingTop: "1rem", letterSpacing: "0.1rem" }}
            // style={{ margin: "0 auto" }}
            animationSpeed={2}
          >
            BY RICHA GOYAL SIKRI
          </GradientText>
          <ScrollReveal
            baseOpacity={0.1}
            enableBlur={true}
            baseRotation={0}
            blurStrength={4}
            textClassName="campaigns-richa--p"
            textMargin="2rem 0"
            textStyle={{ width: "100%" }}
          >
            Richa Goyal Sikri is a digital storyteller with a sharp marketing
            acumen and a deep-rooted passion for the gem and jewellery industry.
            Armed with a Bachelor's degree in Commerce, an MBA, and specialized
            training from the Gemological Institute of America (GIA), she combines
            business strategy with captivating storytelling to craft impactful
            digital campaigns.
          </ScrollReveal>

        </div>
        <AnimatedContent
          className="campaigns-container-intro-info-container-p2"
          config={{
            tension: 40,
            friction: 25
          }}
          delay={100}
        >
          <img src={richa_cutout_dc} className="campaigns-container-intro-info-container-p2-img" />
        </AnimatedContent>
      </div>

      <InstaRow
        imageStyle={{ marginBottom: "5rem" }}
        viewAll
        style={{ margin: "5.5rem auto", justifyContent: "space-between", width: "90%" }}
      />
      <RichaProcesses />
      <InstaRow
        imageStyle={{ margin: "2rem 0" }}
        style={{ margin: "0rem auto 1.5rem auto", justifyContent: "space-between", width: "90%" }}
      />
    </div>
  );
};
