import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span>🚀</span>
            <span>Innovation First</span>
          </div>
          <h1 className="hero-title">
            Empowering Communities Through
            <span className="highlight"> Sustainable Solutions</span>
          </h1>
          <p className="hero-description">
            NZHC UMF MGO is dedicated to building resilient communities through innovative technology, 
            sustainable development practices, and collaborative partnerships that drive lasting positive change.
          </p>
          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Communities Served</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">95%</span>
              <span className="stat-label">Success Rate</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support Available</span>
            </div>
          </div>
          <div className="hero-buttons">
            <button className="btn btn-primary">
              <span>Get Started</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn btn-secondary">
              <span>Watch Demo</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 3L19 12L5 21V3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-placeholder">
            <div className="placeholder-content">
              <div className="floating-card card-1">
                <span>📊</span>
                <p>Analytics</p>
              </div>
              <div className="floating-card card-2">
                <span>🔒</span>
                <p>Security</p>
              </div>
              <div className="floating-card card-3">
                <span>⚡</span>
                <p>Performance</p>
              </div>
              <div className="main-visual">
                <span>🎯</span>
                <p>NZHC UMF MGO</p>
                <div className="visual-glow"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
