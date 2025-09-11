import { useMemo } from "react";
import Cluster from "../../components/Cluster";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import ImageCarousel from "../../components/mobile/Carousal";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/serviceIntro/desktop/*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

const mobileImagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/header/mobile/*.png",
  { eager: true }
);
const mobileImages = Object.values(mobileImagesMap).map((mod) => mod.default);

export const ServicesHeader = () => {
  const { width } = useWindowDimensions();

  const renderHeader = useMemo(() => {
    if (width > 600) {
      return <Cluster
        images={images}
        width={"105rem"}
        height={"70rem"}
        lockOffset="0vh"
        heading="SERVICES"
        headingContainerStyle={{
          top: "35.65rem",
          left: "53.5rem",
          transform: "translate(-50%, -50%)"
        }}
        imageStyles={[
          {},
          {},
          {
            zIndex: 5,
          },
          {},
          {}
        ]}
        headingStyle={{
          fontSize: "6rem"
        }}
      />
    }

    return <ImageCarousel images={mobileImages} />
  }, [width]);

  return (
    <div className="campaigns-header">
      {renderHeader}
    </div>
  );
};
