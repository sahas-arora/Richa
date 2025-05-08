import CampaignHeader from "./CampaignHeader";
import { RichaIntro } from "./RichaIntro";

import { InstaRow } from "./InstaRow";
import { RichaProcesses } from "./RichaProcesses";
import ScrollReveal from "../../components/ScrollReveal";
import AnimatedContent from "../../components/AnimatedContent";

export const DigitalCampaigns = () => {
  return (
    <div className="campaings-container">
      <CampaignHeader />
      {/* <RichaIntro /> */}

      <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={0}
        blurStrength={4}
        containerClassName="campaigns-intro--p"
        textClassName="campaigns-intro--p-h2"
        addMargin={"-3rem 10rem"}
      >
        Richa Goyal Sikri is a digital storyteller with a sharp marketing
        acumen and a deep-rooted passion for the gem and jewellery industry.
        Armed with a Bachelor's degree in Commerce, an MBA, and specialized
        training from the Gemological Institute of America (GIA), she combines
        business strategy with captivating storytelling to craft impactful
        digital campaigns.
      </ScrollReveal>
      <InstaRow
        style={{ margin: "10.5rem auto", justifyContent: "space-between", width: "90%" }}
        imageStyle={{ marginBottom: "4rem ", height: "inherit", padding: 0 }} />
      <RichaProcesses />
      <InstaRow
        style={{ margin: "6.5rem auto", justifyContent: "space-between", width: "90%" }}
        imageStyle={{ marginBottom: "4rem ", height: "inherit", padding: 0 }} />
    </div>
  );
};
