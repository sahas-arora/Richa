import { useMemo } from "react";
import Cluster from "../../components/Cluster";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import ImageCarousel from "../../components/mobile/Carousal";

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
      imageCredits={[
        "",
        "Photo: Gupta Family",
        "Photo: Adrien Banks",
        "Photo: Chris Johnston",
        "Photo: GEMFIELDS"
      ]}
      imageCreditStyles={[
        {},
        {
          top: "0",
          left: "85%",
          // width: "90%",
          transform: "translate(-50%, 10%)",
          fontSize: "0.5rem",
          color: "#141414",
        },
        {
          bottom: "2.5%",
          left: "7.5%",
          transform: "translate(-50%, -50%)",
          color: "#141414",
          fontSize: "0.5rem",
        },
        {
          bottom: "0",
          left: "95%",
          transform: "translate(-50%, -90%)",
          fontSize: "0.5rem",
          color: "#141414",
          width: "60%"
        },
        {
          bottom: "0",
          left: "100%",
          transform: "translate(-35%, -100%)",
          color: "#141414",
          fontSize: "0.5rem",
          width: "60%"
        },

      ]}
    /> : (
      <ImageCarousel images={mobileImages} />
    )
  }, [width]);

  return (
    <div className="campaigns-header">
      {renderIntro}
    </div>
  );
};

export default BookHeader;
