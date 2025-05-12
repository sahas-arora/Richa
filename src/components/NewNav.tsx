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
                            { label: "Articles", path: "/articles" },
                            { label: "Services", path: "/services" },
                            { label: "Digital Campaigns", path: "/campaigns" },
                            { label: "The Book", path: "/book" },
                            { label: "Gallery", path: "/gallery" },
                            { label: "Contact", path: "/contact" },
                        ].map(({ label, path }) => (
                            <p key={label}>
                                <a href={path}>{label}</a>
                            </p>
                        ))}
                    </div>
                </div>
            </nav>
        </div>
    );
};
