import { useEffect, useState } from "react";
import InstaIcon from "../assets/images/icons/insta";
import LinkedinIcon from "../assets/images/icons/linkedIn";
import { useLocation } from "react-router-dom";
import useWindowDimensions from "../hooks/useWindowDimensions";
import YouTubeIcon from "../assets/images/icons/youtube";

export const NewNaV = ({ showSplash }: { showSplash: boolean }) => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);
    const [changeHamburgerColor, setChangeHamburgerColor] = useState(false);
    const location = useLocation();
    const { width } = useWindowDimensions();

    useEffect(() => {
        // Open nav automatically when on home page after splash
        if (location.pathname === "/" && !showSplash && width > 600) {
            setIsOpen(true);
        } else {
            setIsOpen(false);
        }
    }, [location.pathname, showSplash, width]);

    return (
        <div className="nav-container">
            <div
                className={`menu-toggle ${isOpen ? "open" : ""}`}
                onMouseEnter={() => setChangeHamburgerColor(true)}
                onMouseLeave={() => setChangeHamburgerColor(false)}
                onClick={toggleMenu}
            >
                {isOpen ? (
                    <span
                        style={{ color: changeHamburgerColor ? "#141414" : "#C9B083" }}
                        className="close"
                    >
                        &times;
                    </span>
                ) : (
                    <span
                        style={{ color: changeHamburgerColor ? "#141414" : "#C9B083" }}
                        className="hamburger"
                    >
                        &#9776;
                    </span>
                )}
            </div>

            <nav className={`nav-overlay ${isOpen ? "show" : ""}`}>
                <div className="nav-sub-container">

                    <div className="p2">
                        {[
                            { label: "Home", path: "/" },
                            { label: "Profile", path: "/profile" },
                            {
                                label: "Articles",
                                path: "/articles",
                                subLinks: ["Diamonds", "Gemstones", "Jewelery", "No Stone Unturned"],
                            },
                            {
                                label: "Services",
                                path: "/services",
                                subLinks: [
                                    "Digital Campaigns",
                                    "Articles",
                                    "Creative Writing",
                                    "Masterclasses",
                                    "Panels & Speaking Engagements",
                                ],
                            },
                            { label: "The Book", path: "/book" },
                            { label: "TESTIMONIALS", path: "/testimonials" },
                            { label: "Contact", path: "/contact" },
                        ].map(({ label, path, subLinks }) => (
                            <div key={label} className={`nav-item ${subLinks ? "has-sublinks" : ""}`}>
                                <p>
                                    <a href={path}>{label}</a>
                                </p>
                                {subLinks && (
                                    <div className="sublinks">
                                        {subLinks.map((sub) => (
                                            <a
                                                onClick={() => setIsOpen(false)}
                                                key={sub}
                                                href={`${path}#${sub.toLowerCase().replace(/\s+/g, '-')}`}
                                            >
                                                {sub}
                                            </a>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                    {width > 600 && <div className="p1">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <InstaIcon fill={"#C9B083"} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <LinkedinIcon fill={"#C9B083"} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <YouTubeIcon fill={"#C9B083"} />
                        </a>
                    </div>
                    }
                    {width < 600 && <div className="p1">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <InstaIcon fill={"#C9B083"} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <LinkedinIcon fill={"#C9B083"} />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <YouTubeIcon fill={"#C9B083"} />
                        </a>
                    </div>}
                </div>
            </nav>
        </div>
    );
};
