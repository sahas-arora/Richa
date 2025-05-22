import "../sass/pages/home.scss";
import ImageTrail from "../components/ImageTrail";
import HomeHeader from "./HomeHeader";
import { useEffect, useState } from "react";
import MobileImageFlipper from "../components/mobile/MobileImageFlipper";

// Import all images as a map
const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/landing/compressed/Richa_Goyal_Landing_*.jpg",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Home = (): JSX.Element => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // check on load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="container">
      <div className="main-content">
        {isMobile ? (
          <MobileImageFlipper images={images} />
        ) : (
          <ImageTrail items={images} variant={2}>
            <HomeHeader />
          </ImageTrail>
        )}
      </div>
    </div>
  );
};