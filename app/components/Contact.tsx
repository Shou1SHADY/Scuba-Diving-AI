'use client';

import { useEffect, useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-in');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Get in Touch</h2>
          <p>
            Have questions? Ready to book? We're here to help you start your underwater adventure. Our team is ready to assist you.
          </p>
        </div>

        <div className="contact-content">
          <div className="fade-in">
            <form onSubmit={handleSubmit} className="contact-form">
              <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '2rem', color: 'var(--white)' }}>
                Send us a Message
              </h3>
              
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone Number (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <select
                  name="subject"
                  className="form-control"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a topic</option>
                  <option value="booking">Booking Inquiry</option>
                  <option value="course">Course Information</option>
                  <option value="equipment">Equipment Rental</option>
                  <option value="group">Group Booking</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="form-control"
                  placeholder="Tell us about your diving interests or questions..."
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                Send Message
              </button>
            </form>
          </div>

          <div className="fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="contact-info">
              <div className="info-card">
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '2rem', color: 'var(--white)' }}>
                  Visit Our Dive Center
                </h3>
                
                <div className="info-item">
                  <div className="info-icon">📍</div>
                  <div className="info-text">
                    <h4>Address</h4>
                    <p>123 Ocean Drive, Beach City, BC 12345</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">📞</div>
                  <div className="info-text">
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">💬</div>
                  <div className="info-text">
                    <h4>WhatsApp</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="info-item">
                  <div className="info-icon">✉️</div>
                  <div className="info-text">
                    <h4>Email</h4>
                    <p>info@aquadivecenter.com</p>
                  </div>
                </div>
              </div>

              <div className="info-card">
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', color: 'var(--white)' }}>
                  Operating Hours
                </h3>
                <div style={{ color: 'var(--gray-light)', lineHeight: '1.8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', padding: '0.5rem 0' }}>
                    <span>Monday - Friday</span>
                    <span style={{ color: 'var(--primary-light)', fontWeight: '600' }}>8:00 AM - 6:00 PM</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', padding: '0.5rem 0' }}>
                    <span>Saturday</span>
                    <span style={{ color: 'var(--primary-light)', fontWeight: '600' }}>7:00 AM - 7:00 PM</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                    <span>Sunday</span>
                    <span style={{ color: 'var(--primary-light)', fontWeight: '600' }}>7:00 AM - 5:00 PM</span>
                  </div>
                </div>
                <div style={{
                  marginTop: '1.5rem',
                  padding: '1rem',
                  background: 'rgba(0, 102, 204, 0.1)',
                  borderRadius: 'var(--border-radius)',
                  border: '1px solid rgba(0, 102, 204, 0.2)'
                }}>
                  <p style={{ color: 'var(--primary-light)', fontSize: '0.875rem', margin: 0 }}>
                    <strong>Response Time:</strong> We typically respond within 2 hours during business hours.
                  </p>
                </div>
              </div>

              <div className="info-card">
                <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '1.5rem', color: 'var(--white)' }}>
                  Follow Us
                </h3>
                <p style={{ color: 'var(--gray-light)', marginBottom: '1.5rem' }}>
                  Stay connected for diving tips, special offers, and underwater adventures.
                </p>
                <div className="social-links">
                  <a href="#" className="social-link">f</a>
                  <a href="#" className="social-link">📷</a>
                  <a href="#" className="social-link">🐦</a>
                  <a href="#" className="social-link">📺</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
