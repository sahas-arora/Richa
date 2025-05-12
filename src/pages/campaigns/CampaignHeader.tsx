import Cluster from "../../components/Cluster";
import { RichaIntro } from "./RichaIntro";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/introPhotos/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const CampaignHeader = () => {
  return (
    <div className="campaigns-header">
      <Cluster
        width="100vw"
        heading={"CAMPAIGNS"}
        revealTop="45%"
        revealBottom="0"
        imageStyles={[
          {
            left: '0%',
            top: '35%',
            zIndex: 2,
            width: '37.5vw',
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1

          },
          {
            bottom: '0',
            left: '35%',
            zIndex: 3,
            width: '32.5vw'

          },
          {
            left: '45%',
            top: '15%',
            zIndex: 5,
            width: "12vw"

          },
          {
            height: '50%',
            right: ' 0%',
            top: '47.5%',
            zIndex: 4,

          },
        ]}
        images={images}
        // imageStyl
        height="100vh"
        headingStyle={{
          fontSize: "7rem"
        }}
        lockOffset="0"
        revealContent={
          <RichaIntro />
        }
      />
    </div>
  );
};

export default CampaignHeader;
