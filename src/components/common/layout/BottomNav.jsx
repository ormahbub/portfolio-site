import React from "react";
import { useNav } from "../../contexts/NavContext";
import useCustomTheme from "../../hooks/useTheme";
import "./BottomNav.css";

const BottomNav = () => {
  const { activeTab, changeTab, navItems } = useNav();
  const { themeClass } = useCustomTheme();

  return (
    <nav className={`bottom-nav ${themeClass}`}>
      {navItems.map((item) => (
        <button
          key={item.id}
          className={`bottom-nav-item ${activeTab === item.id ? "active" : ""}`}
          onClick={() => changeTab(item.id)}
          aria-label={item.label}
        >
          <span className="bottom-nav-icon">{item.mobileIcon}</span>
          <span className="bottom-nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
