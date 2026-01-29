import React from "react";
import { useNav } from "../../contexts/NavContext";
import { socialLinks } from "../../constants/socialLinks";
import useCustomTheme from "../../hooks/useTheme";
import "./Sidebar.css";

const Sidebar = () => {
  const { activeTab, changeTab, navItems } = useNav();
  const { themeClass } = useCustomTheme();

  return (
    <aside className={`sidebar ${themeClass}`}>
      <div className="name-section">
        <h1 className="name">Mahbub</h1>
        <div className="title">
          <span className="code-symbol">{"</>"}</span>
          <span>Software Engineer</span>
        </div>
      </div>

      <div className="social-icons">
        {socialLinks.map((social) => (
          <a
            key={social.id}
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label={social.label}
          >
            {social.icon}
          </a>
        ))}
      </div>

      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? "active" : ""}`}
            onClick={() => changeTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            <span className="nav-indicator">→</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
