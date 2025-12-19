import React from "react";
import "./Services.css";

const Services = () => {
  return (
    <section id="about" className="portfolio-about">
      <h2 className="section-title">About Me ( )</h2>
      <div className="portfolio-about-content">
        <div className="portfolio-about-text">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor 
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud 
            exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute 
            irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla 
            pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia 
            deserunt mollit anim id est laborum.
          </p>
        </div>
        <div className="portfolio-about-cards">
          <div className="about-card">
            <div className="about-card-content">
              <div className="about-card-title">Backend Developer</div>
              <a href="#projects" className="about-card-link">Projects ( )</a>
            </div>
            <div className="about-card-icon">
              <span className="about-icon-code">&lt;/&gt;</span>
            </div>
          </div>
          <div className="about-card">
            <div className="about-card-content">
              <div className="about-card-title">Freelancers</div>
                <a href="#projects" className="about-card-link">Hire me</a>

            </div>
            <div className="about-card-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="7 10 12 15 17 10" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="12" y1="15" x2="12" y2="3" stroke="#ffd700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
