'use client';

import { useEffect, useState } from 'react';

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const services = [
    {
      category: 'courses',
      title: 'Discover Scuba Diving',
      price: '$150',
      duration: 'Half Day',
      level: 'Beginner',
      description: 'Perfect introduction to scuba diving for complete beginners with no experience required.',
      icon: '🤿',
      features: ['No experience needed', 'All equipment included', 'Certificate of completion', 'Professional instructor']
    },
    {
      category: 'courses',
      title: 'Open Water Diver',
      price: '$450',
      duration: '3-4 Days',
      level: 'Beginner',
      description: 'Get certified to dive worldwide up to 18 meters with full PADI certification.',
      icon: '🎓',
      features: ['Full PADI certification', '5 theory sessions', '4 open water dives', 'International recognition']
    },
    {
      category: 'courses',
      title: 'Advanced Open Water',
      price: '$350',
      duration: '2-3 Days',
      level: 'Advanced',
      description: 'Expand your skills with deep diving, underwater navigation, and adventure dives.',
      icon: '⭐',
      features: ['Deep dive to 30m', 'Underwater navigation', '3 adventure dives', 'Specialty certification']
    },
    {
      category: 'tours',
      title: 'Coral Reef Exploration',
      price: '$80',
      duration: 'Half Day',
      level: 'All Levels',
      description: 'Guided tour of vibrant coral reefs and diverse marine life with expert guides.',
      icon: '🐠',
      features: ['2 dives included', 'Marine biologist guide', 'Underwater photography', 'Small groups']
    },
    {
      category: 'tours',
      title: 'Night Dive Adventure',
      price: '$100',
      duration: 'Evening',
      level: 'Intermediate',
      description: 'Experience the magical underwater world after dark with nocturnal marine life.',
      icon: '🌙',
      features: ['Night diving certification', 'UV lights provided', 'Nocturnal marine life', 'Unique experience']
    },
    {
      category: 'tours',
      title: 'Wreck Diving Expedition',
      price: '$150',
      duration: 'Full Day',
      level: 'Advanced',
      description: 'Explore historic sunken ships and artificial reefs with penetration diving options.',
      icon: '⚓',
      features: ['Historic wrecks', 'Penetration diving', 'Photography opportunities', 'Advanced certification']
    }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(s => s.category === selectedCategory);

  return (
    <section id="services" className="section section-dark">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Our Services & Courses</h2>
          <p>
            From beginner courses to advanced adventures, we have everything for your diving journey with professional instruction and top-quality equipment.
          </p>
        </div>

        <div className="fade-in">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            marginBottom: '3rem',
            gap: '1rem',
            flexWrap: 'wrap'
          }}>
            {['all', 'courses', 'tours'].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '0.75rem 1.75rem',
                  borderRadius: '50px',
                  border: 'none',
                  background: selectedCategory === category 
                    ? 'var(--gradient-primary)' 
                    : 'rgba(255, 255, 255, 0.05)',
                  color: 'var(--white)',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'var(--transition)',
                  textTransform: 'capitalize',
                  fontSize: '1rem',
                  backdropFilter: 'blur(10px)',
                  border: selectedCategory === category ? 'none' : '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                {category === 'all' ? 'All Services' : category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-3">
          {filteredServices.map((service, index) => (
            <div key={index} className="service-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-image">
                {service.icon}
              </div>
              <div className="service-content">
                <div className="service-header">
                  <h3 className="service-title">{service.title}</h3>
                  <span className="service-price">{service.price}</span>
                </div>
                <p className="service-description">{service.description}</p>
                <ul className="service-features">
                  {service.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <div className="service-actions">
                  <a href="#booking" className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '0.75rem 1.5rem' }}>
                    Book Now
                  </a>
                  <a href="#contact" className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '0.75rem 1.5rem' }}>
                    Learn More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
