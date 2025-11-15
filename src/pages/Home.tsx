import "../sass/pages/home.scss";
import ImageTrail from "../components/ImageTrail";
import HomeHeader from "./HomeHeader";
import { useEffect, useState } from "react";
import MobileHomeHeader from "./mobile/MobileHomeHeader";
import { Helmet } from "react-helmet-async";

// Import all images as a map
const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/landing/compressed/Home_Page-*.webp",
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
    <>
      <Helmet>
        <title>Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller</title>
        <meta property="og:title" content="Richa Goyal Sikri | Writer, Journalist, Gemologist, Author, and Digital Storyteller" />
        <meta property="og:description" content="Official website of Richa Goyal Sikri - Writer, Journalist, Gemologist, Author, and Digital Storyteller specialising in Gemstones, Diamonds, Vintage and Contemporary Jewellery." />
        <meta property="og:image" content="https://richagoyalsikri.com/homePreview.png" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:url" content="https://richagoyalsikri.com" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div className="container">
        <div className="main-content">
          {isMobile ? (
            <MobileHomeHeader />
          ) : (
            <ImageTrail items={images} variant={2}>
              <HomeHeader />
            </ImageTrail>
          )}
        </div>
      </div>
    </>
  );
};