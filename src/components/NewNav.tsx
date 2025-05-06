import React, { useState } from "react";

import insta from "../assets/images/icons/insta.svg";
import linkedIn from "../assets/images/icons/linkedIn.svg";

import "../sass/layout/newNav.scss";

export const NewNaV = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen);


    return (
        <div className="nav-container">
            <div className={`menu-toggle ${isOpen ? "open" : ""}`} onClick={toggleMenu}>
                {isOpen ? <span className="close">&times;</span> : <span className="hamburger">&#9776;</span>}
            </div>

            <nav className={`nav-overlay ${isOpen ? "show" : ""}`}>
                <div className="nav-sub-container">
                    <div className="p1">
                        <img src={insta} />
                        <img src={linkedIn} />
                    </div>

                    <div className="p2">
                        <p>
                            <a href="/">
                                Home
                            </a>
                        </p>
                        <p>
                            <a href="/services">
                                Services
                            </a>
                        </p>
                        <p>
                            <a href="/book">
                                The Book
                            </a>
                        </p>
                        <p>
                            <a href="/campaigns">
                                Digital Campaigns
                            </a>
                        </p>
                        <p>
                            <a href="/articles">
                                Articles
                            </a>
                        </p>
                        <p>
                            <a href="/profile">
                                Profile
                            </a>
                        </p>
                        <p>
                            <a href="/gallery">
                                Gallery
                            </a>
                        </p>
                        <p>
                            <a href="/contact">
                                Contact
                            </a>
                        </p>
                    </div>
                </div>
            </nav>
        </div>
    )
}