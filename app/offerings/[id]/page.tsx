'use client';

import { useParams } from 'next/navigation';

const offeringDetails = {
  1: {
    title: 'Discover Scuba Diving',
    category: 'Course',
    level: 'Beginner',
    duration: 'Half Day',
    price: 150,
    image: 'https://images.unsplash.com/photo-1542762933-3f2b4f6aae98?q=80&w=1200&auto=format&fit=crop',
    description: 'Perfect for first‑timers. Learn basics and enjoy a guided dive.',
    longDescription: 'Your first underwater adventure starts here! This introductory course is designed for complete beginners who want to experience scuba diving without committing to a full certification course. Under the direct supervision of our PADI instructors, you\'ll learn the basic safety guidelines and skills needed to dive, then explore the vibrant underwater world in a controlled environment.',
    itinerary: [
      '8:00 AM - Theory session and safety briefing',
      '9:00 AM - Equipment fitting and basic skills practice in shallow water',
      '10:30 AM - Guided dive to 12 meters depth',
      '12:00 PM - Debrief and certificate presentation',
    ],
    prerequisites: ['Minimum age: 10 years', 'Basic swimming ability', 'Medical questionnaire'],
    inclusions: ['All diving equipment', 'PADI instructor', 'Certificate of completion', 'Light refreshments'],
    exclusions: ['Transportation to dive site', 'Underwater photos (available as add-on)'],
    faqs: [
      { q: 'Do I need any prior experience?', a: 'No experience is necessary. This course is designed for complete beginners.' },
      { q: 'How deep will we dive?', a: 'Maximum depth is 12 meters under direct instructor supervision.' },
      { q: 'Is the certificate a full diving license?', a: 'No, this is an experience certificate. For full certification, consider our Open Water course.' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1542762933-3f2b4f6aae98?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558981403-c5f9899ef405?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514944288352-4b406f152fab?q=80&w=1200&auto=format&fit=crop',
    ],
  },
  2: {
    title: 'Open Water Diver',
    category: 'Course',
    level: 'Beginner',
    duration: '3-4 Days',
    price: 450,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899ef405?q=80&w=1200&auto=format&fit=crop',
    description: 'Get certified to dive worldwide with the PADI Open Water course.',
    longDescription: 'The world\'s most popular scuba diving course - your ticket to underwater adventure! The PADI Open Water Diver certification is recognized globally and allows you to dive to 18 meters with a buddy independently. Our experienced instructors will guide you through theory, confined water dives, and open water dives in a fun and safe environment.',
    itinerary: [
      'Day 1: Theory and confined water dives',
      'Day 2: Theory review and confined water dives',
      'Day 3: Open water dives 1 & 2',
      'Day 4: Open water dives 3 & 4, final exam',
    ],
    prerequisites: ['Minimum age: 10 years', 'Medical fitness to dive', 'Ability to swim 200m and float for 10 minutes'],
    inclusions: ['PADI Open Water manual', 'All diving equipment', 'Certification fees', 'Instructor fees', 'Log book'],
    exclusions: ['PADI eLearning (if chosen)', 'Transportation', 'Meals'],
    faqs: [
      { q: 'How long is the certification valid?', a: 'Your PADI Open Water certification is valid for life!' },
      { q: 'Can I dive anywhere after certification?', a: 'Yes, you can dive worldwide to 18 meters with a buddy.' },
      { q: 'What if I need extra sessions?', a: 'We offer additional sessions at no extra cost if needed.' },
    ],
    gallery: [
      'https://images.unsplash.com/photo-1558981403-c5f9899ef405?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514944288352-4b406f152fab?q=80&w=1200&auto=format&fit=crop',
    ],
  },
};

export default function OfferingDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const offering = offeringDetails[Number(id)];

  if (!offering) {
    return (
      <div className="min-h-screen p-6 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-2">Experience Not Found</h1>
          <p className="text-muted">Please check our offerings page for available experiences.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="section">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="badge">{offering.category}</span>
            <span className="text-sm bg-card border border-card-border rounded px-3 py-1">
              {offering.level}
            </span>
            <span className="text-sm bg-card border border-card-border rounded px-3 py-1">
              {offering.duration}
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2">{offering.title}</h1>
          <p className="text-lg text-muted mb-4">{offering.description}</p>
          <div className="flex items-center gap-4">
            <span className="text-2xl font-bold text-primary">${offering.price}</span>
            <button className="cta">Book Now</button>
            <button className="glass px-4 py-3 rounded-xl">Inquire</button>
          </div>
        </div>

        {/* Gallery */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {offering.gallery.map((img, i) => (
            <div key={i} className="card overflow-hidden">
              <img src={img} alt={`${offering.title} ${i + 1}`} className="w-full h-48 object-cover" />
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-3">About This Experience</h2>
          <p className="text-muted leading-relaxed">{offering.longDescription}</p>
        </div>

        {/* Itinerary */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-3">Itinerary</h2>
          <ul className="space-y-2">
            {offering.itinerary.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold">{i + 1}.</span>
                <span className="text-muted">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Requirements */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-3">Prerequisites</h2>
            <ul className="space-y-2">
              {offering.prerequisites.map((req, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span className="text-sm text-muted">{req}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-3">What's Included</h2>
            <ul className="space-y-2">
              {offering.inclusions.map((inc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary">✓</span>
                  <span className="text-sm text-muted">{inc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Exclusions */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-3">Not Included</h2>
          <ul className="space-y-2">
            {offering.exclusions.map((exc, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-primary">✗</span>
                <span className="text-sm text-muted">{exc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* FAQs */}
        <div className="glass rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-3">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {offering.faqs.map((faq, i) => (
              <div key={i}>
                <h3 className="font-semibold mb-1">{faq.q}</h3>
                <p className="text-sm text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="glass rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-lg font-bold">Ready to dive in?</div>
            <div className="text-sm text-muted">Book your spot or chat with our team for more info.</div>
          </div>
          <div className="flex gap-3">
            <button className="cta">Book Now - ${offering.price}</button>
            <button className="glass px-4 py-3 rounded-xl">Ask a Question</button>
          </div>
        </div>
      </div>
    </div>
  );
}
