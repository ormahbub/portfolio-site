import React from "react";
import { testimonials } from "../../../constants/data";
import useCustomTheme from "../../../hooks/useTheme";
import "./Testimonials.css";

const Testimonials = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`testimonials-section ${themeClass}`}>
      <h2 className="section-title">Client Testimonials</h2>
      <div className="testimonials">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} className="testimonial-card">
            <div className="quote-icon">"</div>
            <p className="testimonial-text">{testimonial.text}</p>
            <div className="testimonial-author">
              <span className="author-name">{testimonial.author}</span>
              <span className="author-role">{testimonial.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
