import React from "react";
import { useNav } from "../../contexts/NavContext";
import Profile from "../sections/Profile";
import Myself from "../sections/Profile/Myself";
import Skills from "../sections/Skills";
import Experience from "../sections/Experience";
import Projects from "../sections/Projects";
import Testimonials from "../sections/Testimonials";
import Contact from "../sections/Contact";
import "./ContentArea.css";

const ContentArea = () => {
  const { activeTab } = useNav();

  const renderContent = () => {
    switch (activeTab) {
      case "profile":
        return <Profile />;
      case "myself":
        return <Myself />;
      case "skills":
        return <Skills />;
      case "experience":
        return <Experience />;
      case "projects":
        return <Projects />;
      case "testimonials":
        return <Testimonials />;
      case "contact":
        return <Contact />;
      default:
        return <Profile />;
    }
  };

  return (
    <main className="content-area">
      <div className="content-section">{renderContent()}</div>
    </main>
  );
};

export default ContentArea;
