import React from "react";
import "./Myself.css";
import useCustomTheme from "../../../../hooks/useTheme";

const Myself = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`myself-section ${themeClass}`}>
      <h2 className="section-title">Philosophy</h2>
      <div className="code-block">
        <pre>{`const engineer = {\n  name: 'Mahbub',\n  role: 'Software Engineer',\n  passion: 'Clean Code',\n  philosophy: 'Simplicity is sophistication'\n};`}</pre>
      </div>
      <div className="philosophy-cards">
        <div className="philosophy-card">
          <div className="philosophy-icon">💡</div>
          <h3>Innovation</h3>
          <p>Building solutions that push boundaries</p>
        </div>
        <div className="philosophy-card">
          <div className="philosophy-icon">⚙️</div>
          <h3>Engineering</h3>
          <p>Systematic approach to problem-solving</p>
        </div>
        <div className="philosophy-card">
          <div className="philosophy-icon">🎯</div>
          <h3>Precision</h3>
          <p>Attention to detail in every line of code</p>
        </div>
      </div>
    </div>
  );
};

export default Myself;
