import React, { useState, useCallback } from "react";
import "../sass/main.scss";
import { Instagram, Linkedin } from "react-feather";

export const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDestinations, setShowDestinations] = useState(false);
  const [onEnquireHover, setOnEnquireHover] = useState(false);
  const [onAboutHover, setOnAboutHover] = useState(false);
  const [hoveredDestination, setHoveredDestination] = useState(null);

  const toggleMenu = () => setIsOpen(!isOpen);

  const setToTrue = useCallback(() => {
    setShowDestinations(true);
  }, []);

  const enquireMedium = useCallback(() => setOnEnquireHover(true), []);
  const removeEnquireMedium = useCallback(() => setOnEnquireHover(false), []);

  const aboutMedium = useCallback(() => setOnAboutHover(true), []);
  const removeAboutMedium = useCallback(() => setOnAboutHover(false), []);

  const handleDestinationHover = useCallback((destination) => {
    setHoveredDestination(destination);
  }, []);

  const handleDestinationLeave = useCallback(() => {
    setHoveredDestination(null);
  }, []);

  return (
    <div className="nav-container">
      <div className={`menu-toggle ${isOpen ? "open" : ""}`} onClick={toggleMenu}>
        {isOpen ? <span className="close">&times;</span> : <span className="hamburger">&#9776;</span>}
      </div>

      <nav className={`nav-overlay ${isOpen ? "show" : ""}`}>
        <div className="nav-content">
          <div className="nav-left">
            <Instagram width={20} height={20} color='#C9B083' style={{ backgroundColor: "transparent" }} />
            <Linkedin height={20} width={20} color='#C9B083' style={{ backgroundColor: "transparent", marginLeft: "2rem" }} />             <div className="nav-links">
              <p
                style={{
                  position: "relative",
                  fontFamily: "AzSRegular",
                  color: "#C9B083"
                }}
                onMouseEnter={setToTrue}
              >
                HOME
              </p>
              <p
                style={{
                  position: "relative",
                  fontFamily: "AzSRegular",
                  color: "#C9B083"
                }}
                onMouseEnter={setToTrue}
              >
                SERVICES
              </p>

              <a
                onMouseEnter={enquireMedium}
                onMouseLeave={removeEnquireMedium}
                href="/contact"
              >
                DIGITAL CAMPAIGNS
              </a>
              <a
                onMouseEnter={aboutMedium}
                onMouseLeave={removeAboutMedium}
                href="/about"
              >
                ARTICLES
              </a>
              <a
                onMouseEnter={aboutMedium}
                onMouseLeave={removeAboutMedium}
                href="/about"
              >
                PROFILE
              </a>
              <a
                onMouseEnter={aboutMedium}
                onMouseLeave={removeAboutMedium}
                href="/about"
              >
                BOOK
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};