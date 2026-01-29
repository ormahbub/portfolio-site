import React from "react";
import { skills } from "../../../constants/data";
import useCustomTheme from "../../../hooks/useTheme";
import "./Skills.css";

const Skills = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`skills-section ${themeClass}`}>
      <h2 className="section-title">Technical Expertise</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div
            key={skill.id}
            className="skill-item"
            style={{ "--index": index }}
          >
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-percent">{skill.level}%</span>
            </div>
            <div className="skill-bar">
              <div
                className="skill-progress"
                style={{
                  width: `${skill.level}%`,
                  "--progress": `${skill.level}%`,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <div className="skills-summary">
        <h3>Specializations</h3>
        <div className="tech-tags">
          <span className="tech-tag">React Ecosystem</span>
          <span className="tech-tag">Node.js</span>
          <span className="tech-tag">TypeScript</span>
          <span className="tech-tag">Cloud Architecture</span>
          <span className="tech-tag">DevOps</span>
        </div>
      </div>
    </div>
  );
};

export default Skills;
