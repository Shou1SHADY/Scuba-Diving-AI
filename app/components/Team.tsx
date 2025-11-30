'use client';

import { useEffect } from 'react';

export default function Team() {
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

  const teamMembers = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder & Master Instructor',
      bio: 'Marine biologist with 20+ years of diving experience. PADI Course Director specializing in conservation diving and marine education.',
      avatar: '👩‍🏫',
      certifications: ['PADI Course Director', 'MSDT', 'Emergency First Response', 'Marine Conservation']
    },
    {
      name: 'Carlos Rodriguez',
      role: 'Senior Dive Instructor',
      bio: 'Former Navy diver with expertise in deep diving and underwater photography. Fluent in English, Spanish, and French.',
      avatar: '👨‍🏫',
      certifications: ['PADI Master Scuba Diver Trainer', 'Deep Diver Specialty', 'Photography Specialty', 'Technical Diving']
    },
    {
      name: 'Emma Thompson',
      role: 'Dive Instructor & Marine Biologist',
      bio: 'Passionate about marine conservation and education. Specializes in coral reef ecology and marine life identification.',
      avatar: '👩‍🔬',
      certifications: ['PADI Open Water Scuba Instructor', 'Marine Biology Degree', 'Coral Reef Specialty', 'Fish ID']
    },
    {
      name: 'Marcus Chen',
      role: 'Technical Diving Instructor',
      bio: 'Expert in technical diving including wreck penetration and cave diving. Safety officer with 15 years of experience.',
      avatar: '👨‍🔧',
      certifications: ['PADI Technical Diving Instructor', 'Wreck Diving Specialty', 'Cave Diving Certified', 'Safety Officer']
    }
  ];

  return (
    <section id="team" className="section section-dark">
      <div className="container">
        <div className="section-title fade-in">
          <h2>Meet Our Expert Team</h2>
          <p>
            Certified professionals dedicated to your safety and enjoyment. Our instructors bring decades of combined experience and passion for diving.
          </p>
        </div>

        <div className="grid-2">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="team-avatar">
                {member.avatar}
              </div>
              <div className="team-info">
                <h3 className="team-name">{member.name}</h3>
                <p className="team-role">{member.role}</p>
                <p className="team-bio">{member.bio}</p>
                <div className="team-certifications">
                  {member.certifications.map((cert, i) => (
                    <span key={i} className="cert-badge">
                      {cert}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
                  <a href="#booking" className="btn btn-primary" style={{ fontSize: '0.875rem', padding: '0.5rem 1.25rem' }}>
                    Book with {member.name.split(' ')[0]}
                  </a>
                  <a href="#contact" className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1.25rem' }}>
                    View Profile
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="fade-in" style={{ marginTop: '4rem' }}>
          <div style={{
            background: 'rgba(26, 31, 46, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: 'var(--border-radius-lg)',
            padding: '3rem',
            textAlign: 'center',
            backdropFilter: 'blur(20px)'
          }}>
            <h3 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '1rem', color: 'var(--white)' }}>
              Join Our Team
            </h3>
            <p style={{ fontSize: '1.125rem', color: 'var(--gray-light)', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
              We're always looking for passionate diving professionals. If you're certified and love sharing the underwater world, we'd love to hear from you.
            </p>
            <a href="#contact" className="btn btn-primary">
              View Career Opportunities
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
