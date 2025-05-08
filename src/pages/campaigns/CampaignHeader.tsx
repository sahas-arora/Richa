import Cluster from "../../components/Cluster";
import { RichaIntro } from "./RichaIntro";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/campaigns_intro/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const CampaignHeader = () => {
  return (
    <div className="campaigns-header">
      <Cluster
        images={images}
        height="80vh"
        lockOffset="10vh"
        revealContent={
          <RichaIntro />
        }
      />
    </div>
  );
};

export default CampaignHeader;
