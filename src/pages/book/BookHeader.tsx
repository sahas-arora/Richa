import Cluster from "../../components/Cluster";

const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../../assets/images/book/book_*.png",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const BookHeader = () => {
  return (
    <div className="campaigns-header">
      <Cluster
        images={images}
        height="80vh"
        lockOffset="10vh"
        width="80vw"
        revealContent={
          <div className="campaigns-header--revealContent">THE BOOK</div>
        }
      />
    </div>
  );
};
