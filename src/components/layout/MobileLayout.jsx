import React from "react";
import BottomNav from "./BottomNav";
import ContentArea from "./ContentArea";
import useCustomTheme from "../../hooks/useTheme";
import "./MobileLayout.css";

const MobileLayout = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`mobile-layout ${themeClass}`}>
      <ContentArea />
      <BottomNav />
    </div>
  );
};

export default MobileLayout;
