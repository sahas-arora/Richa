import "../sass/pages/home.scss";
import ImageTrail from "../components/ImageTrail";
import HomeHeader from "./HomeHeader";
import img1 from "../assets/images/landing/compressed/Richa_Goyal_Landing_1.jpg";


const images = [img1, img1, img1, img1, img1, img1, img1, img1]

// Import all images as a map
// const imagesMap: Record<string, { default: string }> = import.meta.glob(
//   "../assets/images/landing/compressed/Home_Page_1.png",
//   { eager: true }
// );
// const images = Object.values(imagesMap).map((mod) => mod.default);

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
