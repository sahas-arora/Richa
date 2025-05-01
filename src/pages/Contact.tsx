import React from "react";
import contact_1 from "../assets/images/contact/contact_1.png";
import contact_2 from "../assets/images/contact/contact_2.png";

import "../sass/main.scss";
import { ImageWithBorder } from "../components/Image";

export const Contact = () => {


  return (
    <div className="contact-container">
      <div className="contact-form">
        <h1>CONTACT</h1>
        <div className="contact-form-left">
          <h2>GET IN TOUCH</h2>
          <a>info@richa.com</a>

          <input type="text" placeholder="Full name" />
          <input type="text" placeholder="Address" />
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <input style={{ flex: 0.7 }} type="text" placeholder="City" />
            <input style={{ flex: 0.3 }} type="text" placeholder="Postcode" />
          </div>
          <input type="text" placeholder="Contact Phone" />
          <input type="email" placeholder="E-mail" />
          <input type="email" placeholder="Message" />

          <input type="checkbox">
            {/* <span>I want to protect my data by signing an NDA</span> */}
          </input>

          <button>
            Send Message
          </button>
        </div>
        <div className="contact-form-right">
          <div className="contact-form-right-image-container-1">
            <img
              className="contact-form-right-image-container-1-img1"
              src={contact_1}
            />

          </div>
          <div className="contact-form-right-image-container-2">

            <img
              src={contact_2}
              className="contact-form-right-image-container-2-img2"

            />

          </div>
        </div>
      </div>
    </div>
  )

};

