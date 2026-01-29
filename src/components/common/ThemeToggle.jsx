import React from "react";
import useCustomTheme from "../../hooks/useTheme";
import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { toggleTheme, isDarkMode } = useCustomTheme();

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      {isDarkMode ? "☀️" : "🌙"}
    </button>
  );
};

export default ThemeToggle;
