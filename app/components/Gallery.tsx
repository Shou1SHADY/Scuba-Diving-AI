'use client';

import { useEffect, useState } from 'react';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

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

  const galleryItems = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    title: `Underwater Adventure ${i + 1}`,
    category: ['Coral Reef', 'Marine Life', 'Wreck Dive', 'Night Dive'][i % 4],
    icon: ['🐠', '🐟', '🦈', '🐢', '🐙', '🦑', '🦀', '🦞', '🌊', '🤿', '⚓', '🚢'][i]
  }));

  return (
    <>
      <section id="gallery" className="section section-light">
        <div className="container">
          <div className="section-title fade-in">
            <h2>Underwater Gallery</h2>
            <p>
              Explore the beauty and diversity of the underwater world through our diving experiences and marine life encounters.
            </p>
          </div>

          <div className="gallery-grid">
            {galleryItems.map((item, index) => (
              <div
                key={item.id}
                className="gallery-item fade-in"
                style={{ 
                  animationDelay: `${index * 0.05}s`,
                  background: `var(--gradient-primary)`
                }}
                onClick={() => setSelectedImage(item.id)}
              >
                <div style={{ fontSize: '3rem', opacity: 0.3 }}>
                  {item.icon}
                </div>
                <div className="gallery-overlay">
                  <h4 className="gallery-title">{item.title}</h4>
                  <p className="gallery-category">{item.category}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="fade-in" style={{ textAlign: 'center', marginTop: '3rem' }}>
            <a href="#contact" className="btn btn-primary">
              View More Photos
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0, 0, 0, 0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            cursor: 'pointer',
            backdropFilter: 'blur(10px)'
          }}
          onClick={() => setSelectedImage(null)}
        >
          <div style={{
            width: '90%',
            height: '90%',
            maxWidth: '800px',
            maxHeight: '600px',
            background: 'var(--gradient-primary)',
            borderRadius: 'var(--border-radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '8rem',
            opacity: 0.4,
            position: 'relative',
            boxShadow: 'var(--shadow-xl)'
          }}>
            {galleryItems[selectedImage].icon}
            <button
              style={{
                position: 'absolute',
                top: '20px',
                right: '40px',
                color: 'white',
                fontSize: '48px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(0, 0, 0, 0.5)',
                backdropFilter: 'blur(10px)',
                transition: 'var(--transition)'
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)';
              }}
            >
              ×
            </button>
            <div style={{
              position: 'absolute',
              bottom: '30px',
              left: '50%',
              transform: 'translateX(-50%)',
              textAlign: 'center',
              color: 'white'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>
                {galleryItems[selectedImage].title}
              </h3>
              <p style={{ opacity: 0.8 }}>
                {galleryItems[selectedImage].category}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
