import Cluster from "../../components/Cluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/campaigns/introPhotos/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const CampaignHeader = () => {
  return (
    <div className="campaigns-header">
      <div style={{ height: "10vh" }} />
      <Cluster

        lockOffset="0vh"
        clusterStyle={{
        }}
        revealStyle={{
          top: "10%"
        }}
        // imageStyles={[
        //   {
        //     left: "-5%",
        //     width: "30vw"
        //   },
        //   {
        //     top: '-5%',
        //     left: '15%',
        //     zIndex: 1,

        //   },
        //   {
        //     bottom: '14%',
        //     left: '32%',
        //     zIndex: 3,
        //     // width: "27.5vw"
        //     // height: '0vh'

        //   },
        //   {
        //     left: '45%',
        //     top: '15%',
        //     zIndex: 4,
        //     opacity: 1
        //     // width: "12.5vw"

        //   },
        //   {
        //     right: '0%',
        //     top: '20%',
        //     zIndex: 2,
        //     width: "45rem"
        //     // width: "30vw"
        //     // height: '10vh'

        //   },
        // ]}
        heading="CAMPAIGNS"
        images={images}
        revealTop="50%"
        width="80vw"
        height="100vh"
        headingStyle={{
          fontSize: "7rem",
          zIndex: 100000
        }}
        headingContainerStyle={{
          left: "50%",
          top: "50%"
        }}
      />


    </div>
  );
};

export default CampaignHeader;
