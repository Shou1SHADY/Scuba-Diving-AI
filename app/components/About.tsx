'use client';

import { useEffect } from 'react';

export default function About() {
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

  return (
    <section id="about" className="section section-light">
      <div className="container">
        <div className="section-title fade-in">
          <h2>About AquaDive Center</h2>
          <p>
            Your gateway to underwater adventures since 2008. We combine passion, expertise, and safety to create unforgettable diving experiences.
          </p>
        </div>

        <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
          <div className="fade-in">
            <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1.5rem', color: 'var(--white)' }}>
              15+ Years of Diving Excellence
            </h3>
            <p style={{ marginBottom: '1.5rem', lineHeight: '1.8' }}>
              Founded by marine biologists and diving enthusiasts, AquaDive Center has been 
              introducing people to the wonders of the underwater world for over 15 years. 
              Our passion for ocean conservation and safety has made us the top choice for 
              divers of all levels.
            </p>
            <p style={{ marginBottom: '2rem', lineHeight: '1.8' }}>
              We believe that everyone should experience the beauty and tranquility of diving. 
              Our team of certified instructors ensures that each dive is not just safe, but 
              truly memorable and educational.
            </p>
            
            <div className="grid-3">
              <div className="card">
                <div className="card-icon">🏆</div>
                <h3>PADI 5-Star IDC</h3>
                <p>Highest certification level with internationally recognized training standards and safety protocols.</p>
              </div>
              <div className="card">
                <div className="card-icon">🌊</div>
                <h3>Eco-Friendly</h3>
                <p>Committed to ocean conservation and sustainable diving practices to protect marine ecosystems.</p>
              </div>
              <div className="card">
                <div className="card-icon">👥</div>
                <h3>Small Groups</h3>
                <p>Personalized attention with maximum 4 divers per instructor for quality and safety.</p>
              </div>
            </div>
          </div>

          <div className="fade-in" style={{ animationDelay: '0.2s' }}>
            <div style={{
              height: '400px',
              background: 'var(--gradient-primary)',
              borderRadius: 'var(--border-radius-lg)',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)'
            }}>
              <div style={{ 
                fontSize: '6rem', 
                opacity: 0.3,
                position: 'relative',
                zIndex: 1
              }}>
                🤿
              </div>
              <div style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'var(--gradient-accent)',
                color: 'white',
                padding: '1rem 1.5rem',
                borderRadius: 'var(--border-radius)',
                fontWeight: 'bold',
                boxShadow: 'var(--shadow-md)',
                zIndex: 2
              }}>
                15+ Years
              </div>
              <div style={{
                position: 'absolute',
                bottom: '20px',
                left: '20px',
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                padding: '1rem',
                borderRadius: 'var(--border-radius)',
                color: 'white',
                fontSize: '0.875rem',
                zIndex: 2
              }}>
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>Industry Leader</div>
                <div>Trusted by 5000+ divers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
