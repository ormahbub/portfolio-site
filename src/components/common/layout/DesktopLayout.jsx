import React from "react";
import Sidebar from "./Sidebar";
import ContentArea from "./ContentArea";
import useCustomTheme from "../../hooks/useTheme";
import "./DesktopLayout.css";

const DesktopLayout = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`desktop-layout ${themeClass}`}>
      <Sidebar />
      <ContentArea />
    </div>
  );
};

export default DesktopLayout;
