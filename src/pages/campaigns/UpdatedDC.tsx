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
    </div>
  );
};
