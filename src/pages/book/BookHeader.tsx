import { useMemo } from "react";
import Cluster from "../../components/Cluster";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { ImageSlider } from "../../components/mobile/ImageSlider";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/header/desktop/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const mobileImagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/intro/mobile/book_flipper/*.png",
  { eager: true }
);
const mobileImages = Object.values(mobileImagesMap).map((mod) => mod.default);



const BookHeader = () => {
  const { width } = useWindowDimensions();



  const renderIntro = useMemo(() => {
    return width > 600 ? <Cluster
      images={images}
      width={"105rem"}
      height={"70rem"}
      // height={width > 600 ? "70rem" : "50rem"}
      lockOffset="0vh"
      heading="THE BOOK"
      headingContainerStyle={{
        display: width < 600 && "none",
        top: "35rem",
        left: "53.25rem",
        transform: "translate(-50%, -50%)"
      }}
      headingStyle={{
        fontSize: "6rem"
      }}
    /> : (
      <ImageSlider images={mobileImages} />
    )
  }, [width]);

  return (
    <div className="campaigns-header">
      {renderIntro}
    </div>
  );
};

export default BookHeader;
