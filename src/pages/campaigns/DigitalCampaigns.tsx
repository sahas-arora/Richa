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
            style={{ padding: "0rem auto", margin: "-6rem auto 2rem auto", letterSpacing: "0.1rem", zIndex: 100 }}
          >
            DIGITAL CAMPAIGN BY RICHA GOYAL SIKRI
          </GradientText>

          <ScrollReveal
            baseOpacity={0.1}
            enableBlur={true}
            baseRotation={0}
            blurStrength={4}
            textClassName="campaigns-richa--p"
            textMargin="1rem 0"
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

      </div>

      <div style={{ marginTop: "-5rem" }}>
        <InstaRow
          viewAll
          style={{
            // margin: "-4rem auto", 
            justifyContent: "space-between", width: "90%"
          }}
        />
      </div>
      <div style={{ height: "10vh" }} />
      <RichaProcesses />
      <InstaRow
        imageStyle={{ margin: "2rem 0" }}
        style={{ margin: "0rem auto 1.5rem auto", justifyContent: "space-between", width: "90%" }}
      />
    </div>
  );
};
