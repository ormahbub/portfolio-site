import React, { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NavProvider } from "./contexts/NavContext";
import useMobileDetect from "./hooks/useMobileDetect";
import DesktopLayout from "./components/layout/DesktopLayout";
import MobileLayout from "./components/layout/MobileLayout";
import ThemeToggle from "./components/common/ThemeToggle";
import "./App.css";

function App() {
  const isMobile = useMobileDetect();

  return (
    <ThemeProvider>
      <NavProvider>
        <div className="app">
          <ThemeToggle />
          {isMobile ? <MobileLayout /> : <DesktopLayout />}
        </div>
      </NavProvider>
    </ThemeProvider>
  );
}

export default App;
