import CampaignHeader from "./CampaignHeader";
import RichaIntro from "./RichaIntro";

import "../../sass/pages/updatedDC.scss";
import { InstaRow } from "./InstaRow";
import { RichaProcesses } from "./RichaProcesses";

export const UpdatedDC = () => {
  return (
    <div className="campaings-container">
      <CampaignHeader />
      <RichaIntro />
      <InstaRow />
      <RichaProcesses />
      <InstaRow />



      {/* <section >
        <h2 >
          DIGITAL CAMPAIGNS BY RICHA GOYAL SEKRI
        </h2>

        <div >
          <div >
            <img
              src={richa_cutout_dc}
            />

            <div >
              Richa Goyal Sikri is a digital storyteller with a sharp marketing
              acumen and a deep-rooted passion for the gem and jewelry industry.
              Armed with a Bachelor’s degree in Commerce, an MBA, and
              specialized training from the Gemological Institute of America
              (GIA), she combines business strategy with captivating
              storytelling to craft impactful digital campaigns.
              <div
                // className="hero-overlay"
                style={{ transform: `translateY(${-overlayHeight * 5}px)` }}
              />
            </div>
          </div>
        </div>
      </section>

      <div >{renderInstaImages}</div> */}
    </div>
  );
};
