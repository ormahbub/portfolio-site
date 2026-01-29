import { useTheme } from "../contexts/ThemeContext";

const useCustomTheme = () => {
  const { darkMode, toggleDarkMode } = useTheme();

  return {
    isDarkMode: darkMode,
    toggleTheme: toggleDarkMode,
    themeClass: darkMode ? "dark-mode" : "light-mode",
  };
};

export default useCustomTheme;
