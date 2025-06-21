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
        heading="THE BOOK"
        images={images}
        width="95vw"
        height="100vh"
        headingStyle={{
          fontSize: "7rem",
        }}
        headingContainerStyle={{
          top: "57.5%",
          left: "50%",
          transform: "translate(-50%, -50%)"

        }}
      />

    </div>
  );
};

export default BookHeader;
