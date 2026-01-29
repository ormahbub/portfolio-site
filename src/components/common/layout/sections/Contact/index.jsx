import React from "react";
import { contactInfo } from "../../../constants/data";
import useCustomTheme from "../../../hooks/useTheme";
import CodeSymbol from "../../common/CodeSymbol";
import "./Contact.css";

const Contact = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`contact-section ${themeClass}`}>
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-info">
        <div className="contact-item">
          <span className="contact-icon">✉️</span>
          <div>
            <p className="contact-label">Email</p>
            <p className="contact-value">{contactInfo.email}</p>
          </div>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📱</span>
          <div>
            <p className="contact-label">Phone</p>
            <p className="contact-value">{contactInfo.phone}</p>
          </div>
        </div>
        <div className="contact-item">
          <span className="contact-icon">📍</span>
          <div>
            <p className="contact-label">Location</p>
            <p className="contact-value">{contactInfo.location}</p>
          </div>
        </div>
      </div>
      <div className="contact-cta">
        <p>Available for interesting projects</p>
        <button className="email-btn">
          <CodeSymbol>{"</>"}</CodeSymbol>
          <span>Send Email</span>
        </button>
      </div>
    </div>
  );
};

export default Contact;
