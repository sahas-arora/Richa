import { useCallback, useEffect, useState } from "react";
import { useServices } from "../../data/services";
import useWindowDimensions from "../../hooks/useWindowDimensions";
import { useLocation } from "react-router-dom";

export const NavServices = ({
  currentTab,
  setCurrentTab,
}: {
  currentTab:
  | "Digital Campaigns"
  | "Articles"
  | "Creative Writing"
  | "Masterclasses"
  | "Panels And Speaking Engagements";
  setCurrentTab: React.Dispatch<
    React.SetStateAction<
      | "Digital Campaigns"
      | "Articles"
      | "Creative Writing"
      | "Masterclasses"
      | "Panels And Speaking Engagements"
    >
  >;
}) => {
  const services = useServices();
  const names = services.map((s) => s.name);
  const [isOpen, setIsOpen] = useState(false);
  const { width } = useWindowDimensions();
  const location = useLocation();

  // 👇 track which service is hovered
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const formatHash = useCallback((hash: string) => {
    return hash
      .replace("#", "")
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  }, []);

  useEffect(() => {
    if (currentTab) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }, [currentTab]);

  useEffect(() => {
    if (location.hash) {
      setCurrentTab(formatHash(location.hash) as typeof currentTab);
    }
  }, [formatHash, location, setCurrentTab]);

  return (
    <div
      className="book-nav-wrapper-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      style={{
        position: "sticky",
        width: "80vw",
        top: width > 600 ? "12%" : "2.5%",
        flexDirection: width > 600 ? "row" : "column",
      }}
    >
      <div className="book-nav-text-container">
        <div
          className="book-nav-text-wrapper"
          style={{
            display: "flex",
            flexDirection: width > 600 ? "row" : "column",
            justifyContent: "space-around",
            width: "100%",
            height: width > 600 && "7rem",
            alignItems: "center"
          }}
        >
          {width < 600 && !isOpen ? (
            <h2>{currentTab}</h2>
          ) : (
            names.map((service, index) => (
              <h2
                key={index}
                onMouseEnter={() => setHoveredTab(service)}
                onMouseLeave={() => setHoveredTab(null)}
                onClick={() => {
                  setCurrentTab(service as typeof currentTab);
                  setIsOpen(false);
                }}
                style={{
                  fontFamily: "azo-sans-web, sans-serif",
                  fontWeight: currentTab === service ? 700 : 400,
                  textDecoration: hoveredTab === service ? "underline" : "none", // 👈 underline only hovered
                  cursor: "pointer",
                  alignSelf: "center",
                  textUnderlineOffset: "0.5rem"
                }}
              >
                {service}
              </h2>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
