import React from "react";
import { socialLinks } from "../../../constants/socialLinks";
import useCustomTheme from "../../../hooks/useTheme";
import "./Profile.css";

const Profile = () => {
  const { themeClass } = useCustomTheme();

  return (
    <div className={`profile-section ${themeClass}`}>
      <div className="profile-header">
        <div className="profile-avatar">
          <span className="avatar-icon">👨‍💻</span>
        </div>
        <h1 className="profile-name">Mahbub</h1>
        <div className="profile-title">
          <span className="code-symbol">{"</>"}</span>
          <span>Software Engineer</span>
        </div>
        <div className="profile-social">
          {socialLinks.map((social) => (
            <a
              key={social.id}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-social-icon"
              aria-label={social.label}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <p className="profile-bio">
          Passionate about building scalable applications with clean code and
          modern architecture. Specialized in full-stack development.
        </p>
      </div>
    </div>
  );
};

export default Profile;
