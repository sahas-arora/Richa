import CampaignHeader from "./CampaignHeader";
import RichaIntro from "./RichaIntro";

import "../../sass/pages/updatedDC.scss";
import { InstaRow } from "./InstaRow";
import { RichaProcesses } from "./RichaProcesses";
import ScrollReveal from "../../components/ScrollReveal";
import AnimatedContent from "../../components/AnimatedContent";

export const UpdatedDC = () => {
  return (
    <div className="campaings-container">
      <CampaignHeader />
      <RichaIntro />

      <ScrollReveal
        baseOpacity={0.1}
        enableBlur={true}
        baseRotation={3}
        blurStrength={4}
        textClassName="campaigns-richa--p"
      // textClassName=""
      >
        Richa Goyal Sikri is a digital storyteller with a sharp marketing acumen
        and a deep-rooted passion for the gem and jewellery industry. Armed with a
        Bachelor's degree in Commerce, an MBA, and specialized training from the
        Gemological Institute of America (GIA), she combines business strategy
        with captivating storytelling to craft impactful digital campaigns.
      </ScrollReveal>

      <AnimatedContent
        distance={200}
        direction="vertical"
        reverse={false}
        config={{ tension: 80, friction: 20 }}
        initialOpacity={0.2}
        animateOpacity
        scale={1.1}
        threshold={0.2}
      >
        <InstaRow />
      </AnimatedContent>
      <RichaProcesses />
      <InstaRow />
    </div>
  );
};
