import { useState } from "react";

import insta from "../assets/images/icons/insta.svg";
import linkedIn from "../assets/images/icons/linkedIn.svg";

export const NewNaV = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);
    const [changeHamburgerColor, setChangeHamburgerColor] = useState(false);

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
                    <div className="p1">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                            <img src={insta} className="social-icon" />
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                            <img src={linkedIn} className="social-icon" />
                        </a>
                    </div>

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
                                    "Panels And Speaking Engagements",
                                ],
                            },
                            { label: "Digital Campaigns", path: "/campaigns" },
                            { label: "The Book", path: "/book" },
                            { label: "Gallery", path: "/gallery" },
                            { label: "Contact", path: "/contact" },
                        ].map(({ label, path, subLinks }) => (
                            <div key={label} className={`nav-item ${subLinks ? "has-sublinks" : ""}`}>
                                <p>
                                    <a href={path}>{label}</a>
                                </p>
                                {subLinks && (
                                    <div className="sublinks">
                                        {subLinks.map((sub) => (
                                            <a key={sub}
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
                </div>
            </nav>
        </div>
    );
};
