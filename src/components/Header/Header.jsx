import React from "react";
import "./Header.css";
import profile from "../../assets/images/Lukita.png";

const Header = () => {
  return (
    <header className="portfolio-header">
      <div className="portfolio-header-left">
  <div className="portfolio-header-greeting">Hello, i am</div>

  <h1 className="portfolio-header-name">

    <span className="name-highlight">     <span className="bracket">&lt;</span> John<br />Doe</span>
    <span className="bracket">/&gt;</span>
  </h1>

  <div className="portfolio-header-role">Backend Developer</div>

  <div className="portfolio-header-stats">
    <div className="stat-item">
      <div className="stat-number">5</div>
      <div className="stat-label">YEARS OF<br />EXPERIENCE</div>
    </div>

    <div className="stat-item">
      <div className="stat-number">13</div>
      <div className="stat-label">PROJECTS COMPLETED<br />AROUND THE WORLD</div>
    </div>
  </div>
</div>

      <div className="portfolio-header-right">
        <div className="avatar-container">
          <img src={profile} alt="John Doe" className="avatar-image" />
        </div>
      </div>
    </header>
  );
};

export default Header;
