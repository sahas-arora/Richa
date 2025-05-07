import Cluster from "../../components/NewCluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/introPhotos/DC_*.png",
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
          <div className="campaigns-header--revealContent">CAMPAINGS</div>
        }
      />
    </div>
  );
};

export default CampaignHeader;
