'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className={`hero-text fade-in ${isVisible ? 'visible' : ''}`}>
            <div className="hero-badge">
              <span>⭐</span> PADI Certified • 1000+ Happy Divers
            </div>
            <h1>
              Discover the
              <br />
              <span style={{ color: 'var(--primary-light)' }}>Underwater World</span>
            </h1>
            <p className="subtitle">
              Experience the thrill of scuba diving with professional instructors. 
              From beginner courses to advanced adventures, we make your underwater dreams come true.
            </p>
            <div className="hero-buttons">
              <a href="#booking" className="btn btn-primary">
                <span>🤿</span> Book a Dive
              </a>
              <a href="#services" className="btn btn-secondary">
                <span>📚</span> Explore Courses
              </a>
            </div>
            
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">5000+</div>
                <div className="stat-label">Happy Divers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">98%</div>
                <div className="stat-label">Safety Record</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Dive Sites</div>
              </div>
            </div>
          </div>

          <div className={`hero-visual fade-in ${isVisible ? 'visible' : ''}`} style={{ animationDelay: '0.2s' }}>
            <div className="ocean-bg">
              <div className="hero-icon">🤿</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
