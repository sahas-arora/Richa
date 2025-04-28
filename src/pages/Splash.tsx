import { Dispatch, SetStateAction, useEffect, useState } from "react";
import "../sass/pages/splash.scss";

export const Splash = ({ onFinish }: { onFinish: Dispatch<SetStateAction<boolean>> }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      onFinish(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`splash ${mounted ? "visible" : ""}`}>
      <div className="text-container">
        RICHA GOYAL SIKRI
        <div className="overlay"></div>
      </div>
    </div>
  );
};