import Cluster from "../../components/Cluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/header/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const BookHeader = () => {
  return (
    <div className="campaigns-header">
      <Cluster
        clusterStyle={{
        }}

        imageStyles={[
          {
            left: "0%",
            // left: "-5%",
            width: "30vw"
          },
          {
            top: '4%',
            left: '20%',
            // left: '15%',
            zIndex: 1,
          },
          {
            bottom: '3%',
            left: '30%',
            zIndex: 3,
            width: "44rem",
          },
          {
            left: '52%',
            top: '15%',
            zIndex: 4,
            opacity: 1,
            width: "15vw"

          },
          {
            // right: '-1%',
            right: '0%',
            top: '20%',
            zIndex: 2,
            width: "42rem"
            // width: "32vw"
            // height: '10vh'

          },
        ]}
        heading="THE BOOK"
        images={images}
        revealTop="50%"
        width="95vw"
        height="100vh"
        headingStyle={{
          fontSize: "7rem",
        }}
        headingContainerStyle={{
          left: "50%",
          top: "55%"
        }}
      />

    </div>
  );
};

export default BookHeader;
