import HomeHeader from "./HomeHeader";

export const Splash = ({ showSplash }: { showSplash: boolean }) => {
  return (
    <div className={`splash ${showSplash ? "visible" : ""}`}>
      <HomeHeader isSplash />
    </div>
  );
};
