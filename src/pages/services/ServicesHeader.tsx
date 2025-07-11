import Cluster from "../../components/Cluster";
import useWindowDimensions from "../../hooks/useWindowDimensions";


const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/serviceIntro/desktop/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);


const mobileImagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/serviceIntro/mobile/*.png",
  { eager: true }
);
const mobileImages = Object.values(mobileImagesMap).map((mod) => mod.default);

export const ServicesHeader = () => {
  const { width } = useWindowDimensions();

  return (
    <div className="campaigns-header">
      <Cluster
        images={width > 600 ? images : mobileImages}
        width={width > 600 ? "105rem" : "90vw"}
        height={width > 600 ? "70rem" : "40vh"}
        lockOffset="0vh"
        heading="SERVICES"
        headingContainerStyle={{
          display: width < 600 && "none",

          top: "35.5rem",
          left: "53.5rem",
          transform: "translate(-50%, -50%)"
        }}
        headingStyle={{
          fontSize: "6rem"
        }}
      />

    </div>
  );
};
