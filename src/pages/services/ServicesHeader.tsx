import Cluster from "../../components/Cluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/services/header/services_header_*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const ServicesHeader = () => {
  return (
    <div className="campaigns-header">
      <Cluster
        images={images}
        height="80vh"
        lockOffset="10vh"
        revealContent={
          <div className="campaigns-header--revealContent">SERVICES</div>
        }
      />
    </div>
  );
};
