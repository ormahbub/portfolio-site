import React from "react";
import { projects } from "../../../constants/data";
import useCustomTheme from "../../../hooks/useTheme";
import CodeSymbol from "../../common/CodeSymbol";
import "./Projects.css";

const Projects = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`projects-section ${themeClass}`}>
      <h2 className="section-title">Notable Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            <div className="project-icon">
              <CodeSymbol>{"</>"}</CodeSymbol>
            </div>
            <h3 className="project-name">{project.name}</h3>
            <p className="project-tech">{project.tech}</p>
            <p className="project-desc">{project.description}</p>
            <div className="project-status">
              <span className="status-dot"></span>
              <span>Completed</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
