import React, { createContext, useState, useContext } from "react";
import { navItems } from "../constants/navItems";

const NavContext = createContext();

export const useNav = () => {
  const context = useContext(NavContext);
  if (!context) {
    throw new Error("useNav must be used within NavProvider");
  }
  return context;
};

export const NavProvider = ({ children }) => {
  const [activeTab, setActiveTab] = useState("profile");

  const changeTab = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <NavContext.Provider value={{ activeTab, changeTab, navItems }}>
      {children}
    </NavContext.Provider>
  );
};
