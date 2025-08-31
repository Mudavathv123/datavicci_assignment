import React, { useState } from 'react';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-logo">
          <div className="logo-icon">🎯</div>
          <div className="logo-text">
            <h2>NZHC UMF MGO</h2>
            <span className="logo-tagline">Community Solutions</span>
          </div>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <a href="#home" className="nav-link">
            <span className="nav-icon">🏠</span>
            <span>Home</span>
          </a>
          <a href="#about" className="nav-link">
            <span className="nav-icon">ℹ️</span>
            <span>About</span>
          </a>
          <a href="#services" className="nav-link">
            <span className="nav-icon">🛠️</span>
            <span>Services</span>
          </a>
          <a href="#contact" className="nav-link">
            <span className="nav-icon">📞</span>
            <span>Contact</span>
          </a>
          <div className="nav-cta">
            <button className="nav-cta-btn">Get Started</button>
          </div>
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className={`hamburger ${isMenuOpen ? 'active' : ''}`}></span>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
