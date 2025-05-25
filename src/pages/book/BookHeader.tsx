import Cluster from "../../components/Cluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/header/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const BookHeader = () => {
  return (
    <div className="campaigns-header">
      <div style={{ height: "5vh" }} />
      <Cluster
        clusterStyle={{
        }}
        revealStyle={{
          top: "10%"
        }}
        imageStyles={[
          {
            left: "-5%",
            width: "30vw"
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1,
            width: "27.5vw"

          },
          {
            bottom: '7.5%',
            left: '30%',
            zIndex: 3,
            width: "35.5rem"
            // width: "30vw"
            // height: '0vh'

          },
          {
            left: '50%',
            top: '15%',
            zIndex: 4,
            opacity: 1
            // width: "12.5vw"

          },
          {
            right: '-1%',
            top: '20%',
            zIndex: 2,
            width: "30vw"
            // height: '10vh'

          },
        ]}
        heading="THE BOOK"
        images={images}
        revealTop="50%"
        width="80vw"
        height="100vh"
        headingStyle={{
          fontSize: "7rem",
        }}
        headingContainerStyle={{
          left: "50%",
          top: "52.5%"
        }}
      />
      <div style={{ height: "5vh" }} />

    </div>
  );
};

export default BookHeader;
