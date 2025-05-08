import { motion } from "framer-motion";

import "../sass/pages/home.scss";
import ImageTrail from "../components/ImageTrail";

// Import all images as a map
const imagesMap: Record<string, { default: string }> = import.meta.glob(
  "../assets/images/landing/compressed/Home_Richa-*.webp",
  { eager: true }
);
const images = Object.values(imagesMap).map((mod) => mod.default);

export const Home = (): JSX.Element => {
  return (
    <div className="container">
      <div className="main-content">
        <ImageTrail items={images} variant={2}>
          <motion.div
            className="intro-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1>RICHA GOYAL SIKRI</h1>
            <p className="intro-container-sub-heading">
              Journalist, Gemologist, Author, Digital Storyteller
            </p>
            <p className="intro-container-sub-heading-sub">
              Specialising in Gemstones, Diamonds, Vintage and Contemporary
              Jewellery.
            </p>
          </motion.div>
        </ImageTrail>
      </div>
    </div>
  );
};
