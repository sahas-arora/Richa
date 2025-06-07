import { useEffect, useState } from "react";
import HomeHeader from "./HomeHeader";
import MobileHomeHeader from "./mobile/MobileHomeHeader";

export const Splash = ({ showSplash }: { showSplash: boolean }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // check on load
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`splash ${showSplash ? "visible" : ""}`}>
      {
        isMobile ? <MobileHomeHeader isSplash /> : <HomeHeader isSplash />
      }
    </div>
  );
};
