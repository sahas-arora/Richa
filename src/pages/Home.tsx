import "../sass/pages/home.scss";
import ImageTrail from "../components/ImageTrail";
import HomeHeader from "./HomeHeader";

// Import all images as a map
const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/landing/compressed/Richa_Goyal_Landing_*.jpg",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Home = (): JSX.Element => {
  return (
    <div className="container">
      <div className="main-content">
        <ImageTrail items={images} variant={2}>
          <HomeHeader />
        </ImageTrail>
      </div>
    </div>
  );
};
