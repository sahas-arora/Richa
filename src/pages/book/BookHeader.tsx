import Cluster from "../../components/Cluster";
import book_intro from "../../assets/images/book/intro/book_reveal.png";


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

          },
          {
            bottom: '10%',
            left: '30%',
            zIndex: 3,
            width: "30vw"
            // height: '0vh'

          },
          {
            left: '45%',
            top: '15%',
            zIndex: 4,
            opacity: 1
            // width: "12.5vw"

          },
          {
            right: '0%',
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
        revealContent={
          <div className="profile--outro" style={{ backgroundImage: `url(${book_intro})` }}>
          </div>

        }
        headingStyle={{
          fontSize: "7rem",
        }}
        headingContainerStyle={{
          left: "50%",
          top: "50%"
        }}
      />
      {/* <Cluster
        revealTop="50%"
        width="100vw"
        height="100vh"
        heading={"THE BOOK"}
        images={images}
        revealTop="50%"
        lockOffset="0vh"
        imageStyles={[
          {
            left: '0%',
            top: '45%',
            zIndex: 2,
          },
          {
            top: '0',
            left: '15%',
            zIndex: 1,

          },
          {
            bottom: '0%',
            left: '25%',
            zIndex: 3,
            // height: '0vh'

          },
          {
            left: '39%',
            top: '15%',
            zIndex: 4,
            opacity: 1
            // width: "12.5vw"

          },
          {
            right: '0%',
            top: '20%',
            zIndex: 2,
            // height: '10vh'

          },
        ]}
        revealContent={
          <BookIntro />
        }
      /> */}
      <div style={{ height: "5vh" }} />

    </div>
  );
};

export default BookHeader;
