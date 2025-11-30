'use client';

import { useState } from 'react';

const allOfferings = [
  {
    id: 1,
    title: 'Discover Scuba Diving',
    category: 'Course',
    level: 'Beginner',
    duration: 'Half Day',
    price: 150,
    image: 'https://images.unsplash.com/photo-1542762933-3f2b4f6aae98?q=80&w=1200&auto=format&fit=crop',
    description: 'Perfect for first‑timers. Learn basics and enjoy a guided dive.',
    highlights: ['No experience needed', 'All gear included', 'PADI certificate'],
  },
  {
    id: 2,
    title: 'Open Water Diver',
    category: 'Course',
    level: 'Beginner',
    duration: '3-4 Days',
    price: 450,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899ef405?q=80&w=1200&auto=format&fit=crop',
    description: 'Get certified to dive worldwide with the PADI Open Water course.',
    highlights: ['Full certification', '5 confined dives', '4 open water dives'],
  },
  {
    id: 3,
    title: 'Advanced Open Water',
    category: 'Course',
    level: 'Intermediate',
    duration: '2-3 Days',
    price: 350,
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899ef405?q=80&w=1200&auto=format&fit=crop',
    description: 'Level up with deep dives, navigation, and specialty training.',
    highlights: ['Deep dive to 30m', 'Underwater navigation', '3 adventure dives'],
  },
  {
    id: 4,
    title: 'Rescue Diver',
    category: 'Course',
    level: 'Advanced',
    duration: '2-3 Days',
    price: 400,
    image: 'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=1200&auto=format&fit=crop',
    description: 'Learn to prevent and manage problems in the water.',
    highlights: ['Emergency response', 'Self-rescue', 'Rescue scenarios'],
  },
  {
    id: 5,
    title: 'Fun Reef Dives',
    category: 'Fun Dive',
    level: 'All Levels',
    duration: 'Half Day',
    price: 80,
    image: 'https://images.unsplash.com/photo-1514944288352-4b406f152fab?q=80&w=1200&auto=format&fit=crop',
    description: 'Guided boat dives with vibrant coral, turtles, and macro life.',
    highlights: ['2 dives per trip', 'Small groups', 'Marine life guide'],
  },
  {
    id: 6,
    title: 'Night Dive Adventure',
    category: 'Fun Dive',
    level: 'Intermediate',
    duration: 'Evening',
    price: 100,
    image: 'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=1200&auto=format&fit=crop',
    description: 'Experience the underwater world after dark with nocturnal marine life.',
    highlights: ['Underwater lights', 'Unique creatures', 'Certified guide'],
  },
  {
    id: 7,
    title: 'Wreck Dive Special',
    category: 'Fun Dive',
    level: 'Advanced',
    duration: 'Full Day',
    price: 150,
    image: 'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=1200&auto=format&fit=crop',
    description: 'Explore sunken ships and artificial reefs.',
    highlights: ['Historic wrecks', 'Penetration options', 'Photography opportunities'],
  },
  {
    id: 8,
    title: 'Equipment Rental Package',
    category: 'Rental',
    level: 'All Levels',
    duration: 'Per Day',
    price: 40,
    image: 'https://images.unsplash.com/photo-1544551763-6b7f2650f3f3?q=80&w=1200&auto=format&fit=crop',
    description: 'Full scuba gear rental including BCD, regulator, and tanks.',
    highlights: ['Premium gear', 'All sizes', 'Well maintained'],
  },
];

export default function OfferingsPage() {
  const [filters, setFilters] = useState({
    category: 'All',
    level: 'All',
    duration: 'All',
    priceRange: 'All',
  });

  const filteredOfferings = allOfferings.filter((o) => {
    if (filters.category !== 'All' && o.category !== filters.category) return false;
    if (filters.level !== 'All' && o.level !== filters.level) return false;
    if (filters.duration !== 'All' && o.duration !== filters.duration) return false;
    if (filters.priceRange !== 'All') {
      if (filters.priceRange === 'Under 100' && o.price >= 100) return false;
      if (filters.priceRange === '100-300' && (o.price < 100 || o.price > 300)) return false;
      if (filters.priceRange === 'Over 300' && o.price <= 300) return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen p-6">
      <div className="section">
        <h1 className="text-3xl font-bold mb-2">All Diving Experiences</h1>
        <p className="text-muted mb-8">Find the perfect dive or course for your skill level and schedule</p>

        {/* Filters */}
        <div className="glass rounded-2xl p-6 mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Category</label>
              <select
                className="w-full bg-card border border-card-border rounded-lg px-3 py-2 text-sm"
                value={filters.category}
                onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              >
                <option>All</option>
                <option>Course</option>
                <option>Fun Dive</option>
                <option>Rental</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Level</label>
              <select
                className="w-full bg-card border border-card-border rounded-lg px-3 py-2 text-sm"
                value={filters.level}
                onChange={(e) => setFilters({ ...filters, level: e.target.value })}
              >
                <option>All</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>All Levels</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Duration</label>
              <select
                className="w-full bg-card border border-card-border rounded-lg px-3 py-2 text-sm"
                value={filters.duration}
                onChange={(e) => setFilters({ ...filters, duration: e.target.value })}
              >
                <option>All</option>
                <option>Half Day</option>
                <option>Full Day</option>
                <option>2-3 Days</option>
                <option>3-4 Days</option>
                <option>Evening</option>
                <option>Per Day</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Price Range</label>
              <select
                className="w-full bg-card border border-card-border rounded-lg px-3 py-2 text-sm"
                value={filters.priceRange}
                onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
              >
                <option>All</option>
                <option>Under 100</option>
                <option>100-300</option>
                <option>Over 300</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 text-sm text-muted">
          Showing {filteredOfferings.length} of {allOfferings.length} experiences
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredOfferings.map((o) => (
            <div key={o.id} className="card overflow-hidden">
              <div className="h-48 w-full">
                <img src={o.image} alt={o.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="badge">{o.category}</span>
                  <span className="text-lg font-bold text-primary">${o.price}</span>
                </div>
                <h3 className="font-bold text-lg mb-1">{o.title}</h3>
                <p className="text-sm text-muted mb-3">{o.description}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="text-xs bg-card border border-card-border rounded px-2 py-1">
                    {o.level}
                  </span>
                  <span className="text-xs bg-card border border-card-border rounded px-2 py-1">
                    {o.duration}
                  </span>
                </div>
                <ul className="text-xs text-muted mb-4 space-y-1">
                  {o.highlights.map((h, i) => (
                    <li key={i} className="flex items-center gap-1">
                      <span className="text-primary">•</span> {h}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2">
                  <button className="cta text-sm px-3 py-2 flex-1">Book Now</button>
                  <button className="glass text-sm px-3 py-2 rounded-lg flex-1">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
