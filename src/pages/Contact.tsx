import React from "react";
import contact_1 from "../assets/images/contact/contact_1.png";
import contact_2 from "../assets/images/contact/contact_2.png";
import "../sass/pages/contact.scss";

export const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-bg" />
      <div className="contact-form">
        <h1 className="contact-header">CONTACT</h1>
        <div className="contact-sections">
          <div className="contact-sections-left">
            <h2>GET IN TOUCH</h2>
            <a>info@richa.com</a>

            <input data-lpignore="true" type="text" placeholder="Full name" />
            <input type="text" placeholder="Address" />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "5px",
              }}
            >
              <input style={{ flex: 0.7 }} type="text" placeholder="City" />
              <input style={{ flex: 0.3 }} type="text" placeholder="Postcode" />
            </div>
            <input type="text" placeholder="Contact Phone" />
            <input type="email" placeholder="E-mail" />
            <input type="email" placeholder="Message" />

            <div style={{ display: "flex", gap: "1rem", }} className="input-checkbox-container">
              <input type="checkbox" />
              <span>I want to protect my data by signing an NDA</span>
            </div>

            <button>SEND MESSAGE</button>
          </div>
          <div className="contact-sections-right">
            <img src={contact_1} className="contact-sections-right-img2" />
            <img className="contact-sections-right-img1" src={contact_2} />
          </div>
        </div>
      </div>
    </div>
  );
};
