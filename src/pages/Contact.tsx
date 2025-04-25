import React from "react";

import "../sass/main.scss";

export const Contact = () => {
  return (
    <div className="contact-form">
        <h1>CONTACT</h1>
        <div className="input-group">
            <div className="input-container">
            <label>NAME</label>
            <input type="text" />
            </div>
            <div className="input-container">
            <label>PHONE NUMBER</label>
            <input type="text" />
            </div>
        </div>

      <div className="input-container">
        <label>EMAIL</label>
        <input type="email" />
      </div>

      <div className="input-container">
        <label>MESSAGE</label>
        <textarea />
      </div>

    <div className="send-container">
        <button className="send-button">SEND MESSAGE</button>

        <h1 className="email-footer">RICHAGOYAL.SIKRI@GMAIL.COM</h1>
    </div>
    </div>
  );
};

