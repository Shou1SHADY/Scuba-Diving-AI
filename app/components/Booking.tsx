'use client';

import { useEffect, useState } from 'react';

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    participants: 1,
    message: ''
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const timeSlots = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM'];
  const services = [
    'Discover Scuba Diving',
    'Open Water Diver Course',
    'Advanced Open Water',
    'Coral Reef Exploration',
    'Night Dive Adventure',
    'Wreck Diving Expedition'
  ];

  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

    // Add empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }

    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(currentYear, currentMonth, i);
      const isPast = date < today;
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const isAvailable = !isPast && Math.random() > 0.3; // Random availability for demo
      
      days.push({
        day: i,
        available: isAvailable,
        weekend: isWeekend,
        past: isPast
      });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Booking submitted:', { selectedDate, selectedTime, selectedService, formData });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="booking" className="py-20">
      <div className="section">
        <div className="text-center mb-16 animate-on-scroll opacity-0">
          <h2 className="text-4xl font-bold mb-4">Book Your Adventure</h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Reserve your spot for an unforgettable underwater experience
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Calendar & Time Selection */}
          <div className="animate-on-scroll opacity-0">
            <div className="glass rounded-xl p-6 mb-6">
              <h3 className="text-xl font-bold mb-4">Select Date</h3>
              <div className="mb-4">
                <div className="text-sm text-muted mb-2">
                  {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </div>
                <div className="calendar-grid">
                  {weekDays.map((day) => (
                    <div key={day} className="calendar-day text-xs font-semibold text-muted">
                      {day}
                    </div>
                  ))}
                  {calendarDays.map((day, index) => (
                    <div
                      key={index}
                      className={`calendar-day text-sm ${
                        day === null ? 'cursor-default' :
                        day.past ? 'text-muted cursor-not-allowed' :
                        day.available ? 'available cursor-pointer hover:bg-primary/20' :
                        'text-muted cursor-not-allowed'
                      } ${selectedDate === day?.day ? 'selected' : ''}`}
                      onClick={() => day && day.available && !day.past && setSelectedDate(day.day.toString())}
                    >
                      {day?.day || ''}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Available Time Slots</h3>
              <div className="grid grid-cols-2 gap-3">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    className={`p-3 rounded-lg border transition-all ${
                      selectedTime === time
                        ? 'border-primary bg-primary/20 text-primary'
                        : 'border-card-border bg-card hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="animate-on-scroll opacity-0">
            <form onSubmit={handleSubmit} className="glass rounded-xl p-6">
              <h3 className="text-xl font-bold mb-6">Your Details</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Select Service</label>
                <select
                  name="service"
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  required
                >
                  <option value="">Choose a service...</option>
                  {services.map((service) => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Number of Participants</label>
                  <select
                    name="participants"
                    className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                    value={formData.participants}
                    onChange={handleInputChange}
                  >
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Person' : 'People'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Special Requests</label>
                <textarea
                  name="message"
                  rows={3}
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Any special requirements or questions..."
                />
              </div>

              <button
                type="submit"
                className="cta w-full"
                disabled={!selectedDate || !selectedTime || !selectedService}
              >
                Complete Booking
              </button>
            </form>
          </div>
        </div>

        {/* Booking Info */}
        <div className="mt-12 grid md:grid-cols-3 gap-6 animate-on-scroll opacity-0">
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">📅</div>
            <h4 className="font-bold mb-2">Flexible Scheduling</h4>
            <p className="text-sm text-muted">
              Book up to 30 days in advance with easy rescheduling options
            </p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">💰</div>
            <h4 className="font-bold mb-2">Best Price Guarantee</h4>
            <p className="text-sm text-muted">
              Competitive pricing with no hidden fees or charges
            </p>
          </div>
          <div className="glass rounded-xl p-6 text-center">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="font-bold mb-2">Instant Confirmation</h4>
            <p className="text-sm text-muted">
              Receive your booking confirmation immediately via email
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
