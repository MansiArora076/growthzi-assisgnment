import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <>
    <div className="top-strip"></div>

<nav className="portfolio-navbar">
  <div className="portfolio-navbar-logo">JOHNDOE</div>

  <ul className="portfolio-navbar-links">
    <li><a href="#about">About</a></li>
    <li><a href="#skills">Skills</a></li>
    <li><a href="#projects">Projects</a></li>
  </ul>

  <div className="portfolio-navbar-right">
    <a href="https://linkedin.com" className="nav-social">
      <svg viewBox="0 0 24 24">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
      <span>LinkedIn</span>
    </a>

    <a href="https://github.com" className="nav-social">
      <svg viewBox="0 0 24 24">
        <path d="M12 1C5.9 1 1 5.9 1 12c0 4.9 3.2 9.1 7.6 10.6.6.1.8-.3.8-.6v-2c-3.1.7-3.8-1.5-3.8-1.5-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.5-.3-5.2-1.3-5.2-5.6 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.5.1-3.1 0 0 .9-.3 3 1.1a10.4 10.4 0 0 1 5.4 0c2.1-1.4 3-1.1 3-1.1.6 1.6.2 2.8.1 3.1.7.8 1.1 1.7 1.1 2.9 0 4.3-2.7 5.3-5.2 5.6.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11 11 0 0 0 23 12c0-6.1-4.9-11-11-11z"/>
      </svg>
      <span>Github</span>
    </a>

    <a href="#contact" className="contact-btn">
      ✉ Contact me
    </a>
  </div>
</nav>

    </>
  );
};

export default Navbar;
