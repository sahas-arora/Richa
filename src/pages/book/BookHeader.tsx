import { useMemo } from "react";
import Cluster from "../../components/Cluster";
import useWindowDimensions from "../../hooks/useWindowDimensions";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/header/desktop/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);


const mobileImagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/header/mobile/*.png",
  { eager: true }
);
const mobileImages = Object.values(mobileImagesMap).map((mod) => mod.default);

const BookHeader = () => {
  const { width } = useWindowDimensions();
  const clusterInUse = useMemo(() => {
    return <Cluster
      images={width > 600 ? images : mobileImages}
      width={width > 600 ? "105rem" : "90vw"}
      height={width > 600 ? "70rem" : "40vh"}
      // height={width > 600 ? "70rem" : "50rem"}
      lockOffset="0vh"
      heading="THE BOOK"
      headingContainerStyle={{
        display: width < 600 && "none",
        top: "35rem",
        left: width > 600 ? "53.25rem" : "50%",
        transform: "translate(-50%, -50%)"
      }}
      headingStyle={{
        fontSize: "6rem"
      }}
    />
  }, [width]);

  return (
    <div className="campaigns-header">
      {clusterInUse}
    </div>
  );
};

export default BookHeader;
