import { Dispatch, SetStateAction, useEffect, useState } from "react";
import HomeHeader from "./HomeHeader";

export const Splash = ({
  onFinish,
}: {
  onFinish: Dispatch<SetStateAction<boolean>>;
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => {
      onFinish(false);
      // should be >= 1.3 + 1.1 = 2.4s (from animation: illuminate 1.3s ease-in-out 1.1s forwards;)
      // as loading animation starts after 1 sec and takes 
    }, 2400);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`splash ${mounted ? "visible" : ""}`}>
      <HomeHeader isSplash />
    </div>
  );
};
