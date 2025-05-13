import "../sass/pages/home.scss";
import ImageTrail from "../components/ImageTrail";
import HomeHeader from "./HomeHeader";
import img1 from "../assets/images/landing/compressed/Richa_Goyal_Landing_1.jpg";


const images = [img1, img1, img1, img1, img1, img1, img1, img1]

import testImage from "../assets/images/landing/compressed/Home_Richa-01-copy.jpg";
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
        <ImageTrail items={[testImage]} variant={2}>
          <HomeHeader />
        </ImageTrail>
      </div>
    </div>
  );
};
