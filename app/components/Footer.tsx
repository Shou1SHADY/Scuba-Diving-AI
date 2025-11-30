'use client';

import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Newsletter subscription:', email);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
              <div className="logo-icon">🤿</div>
              <span style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--primary-light)' }}>
                AquaDive Center
              </span>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Your premier destination for scuba diving adventures and professional training. 
              Discover the underwater world with safety and expertise.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" title="Facebook">f</a>
              <a href="#" className="social-link" title="Instagram">📷</a>
              <a href="#" className="social-link" title="Twitter">🐦</a>
              <a href="#" className="social-link" title="YouTube">📺</a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#team">Our Team</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Our Services</h3>
            <ul className="footer-links">
              <li><a href="#services">Discover Scuba Diving</a></li>
              <li><a href="#services">Open Water Course</a></li>
              <li><a href="#services">Advanced Diving</a></li>
              <li><a href="#services">Equipment Rental</a></li>
              <li><a href="#services">Guided Tours</a></li>
              <li><a href="#services">Underwater Photography</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Newsletter</h3>
            <p style={{ marginBottom: '1.5rem' }}>
              Subscribe to get diving tips, special offers, and news about marine conservation adventures.
            </p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input
                type="email"
                placeholder="Your email address"
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © 2024 AquaDive Center. All rights reserved. | 
            <a href="#" style={{ color: 'var(--primary-light)', marginLeft: '0.5rem', textDecoration: 'none' }}>Privacy Policy</a> | 
            <a href="#" style={{ color: 'var(--primary-light)', marginLeft: '0.5rem', textDecoration: 'none' }}>Terms of Service</a> | 
            <a href="#" style={{ color: 'var(--primary-light)', marginLeft: '0.5rem', textDecoration: 'none' }}>Cookie Policy</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
