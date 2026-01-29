import React from "react";
import { experience } from "../../../constants/data";
import useCustomTheme from "../../../hooks/useTheme";
import "./Experience.css";

const Experience = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`experience-section ${themeClass}`}>
      <h2 className="section-title">Professional Journey</h2>
      <div className="experience-cards">
        {experience.map((exp) => (
          <div key={exp.id} className="exp-card">
            <div className="exp-year">{exp.year}</div>
            <div className="exp-content">
              <h3>{exp.title}</h3>
              <p className="exp-company">{exp.company}</p>
              <p className="exp-desc">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
