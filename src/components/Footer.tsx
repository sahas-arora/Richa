import React from "react";
// import "./Footer.scss";
import instagramIcon from "../assets/images/icons/insta.png";
import linkedinIcon from "../assets/images/icons/linkedIn.svg";

const Footer = () => {
    return (
        <footer className="rgs-footer">
            <div className="footer-container">
                <div className="footer-email">INFO@RICHA.COM</div>

                <div className="footer-logo">
                    <h1>RICHA</h1>
                    <p>GOYAL SIKRI</p>
                </div>

                <div className="footer-social">
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                        <img src={instagramIcon} alt="Instagram" />
                    </a>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                        <div style={{ padding: "1rem" }}>
                            <img src={linkedinIcon} alt="LinkedIn" />
                        </div>
                    </a>
                </div>
            </div>
            <div className="footer-frame top-left" />
            <div className="footer-frame top-right" />
            <div className="footer-frame bottom-left" />
            <div className="footer-frame bottom-right" />
        </footer>
    );
};

export default Footer;
