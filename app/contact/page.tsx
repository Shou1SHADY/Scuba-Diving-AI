'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen p-6">
      <div className="section max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Get in Touch</h1>
        <p className="text-muted mb-8">We're here to help with your diving adventures</p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                  value={formData.name}
                  onChange={handleChange}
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
                  onChange={handleChange}
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone (Optional)</label>
                <input
                  type="tel"
                  name="phone"
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Subject</label>
                <select
                  name="subject"
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                  value={formData.subject}
                  onChange={handleChange}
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
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="cta w-full">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Contact Information</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="icon-ring">📍</div>
                  <div>
                    <div className="font-semibold">Address</div>
                    <div className="text-sm text-muted">123 Ocean Drive, Beach City, BC 12345</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="icon-ring">📞</div>
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-sm text-muted">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="icon-ring">💬</div>
                  <div>
                    <div className="font-semibold">WhatsApp</div>
                    <div className="text-sm text-muted">+1 (555) 123-4567</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="icon-ring">✉️</div>
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-sm text-muted">info@divingcenter.com</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Operating Hours</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Monday - Friday</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Saturday</span>
                  <span>7:00 AM - 7:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Sunday</span>
                  <span>7:00 AM - 5:00 PM</span>
                </div>
              </div>
              <div className="mt-4 p-3 bg-primary/10 rounded-lg">
                <p className="text-sm text-primary">
                  <strong>Response Time:</strong> We typically respond within 2 hours during business hours.
                </p>
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-3">
                <button className="glass px-4 py-3 rounded-lg text-sm">Book a Dive</button>
                <button className="glass px-4 py-3 rounded-lg text-sm">View Courses</button>
                <button className="glass px-4 py-3 rounded-lg text-sm">Equipment Rental</button>
                <button className="glass px-4 py-3 rounded-lg text-sm">Group Rates</button>
              </div>
            </div>
          </div>
        </div>

        {/* Location Map */}
        <div className="mt-8 glass rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4">Find Us</h2>
          <div className="bg-card rounded-lg h-64 flex items-center justify-center">
            <div className="text-center text-muted">
              <div className="text-4xl mb-2">🗺️</div>
              <p>Interactive map will be displayed here</p>
              <p className="text-sm">123 Ocean Drive, Beach City, BC 12345</p>
            </div>
          </div>
          <div className="mt-4 grid md:grid-cols-3 gap-4 text-sm">
            <div>
              <strong>By Car:</strong> Free parking available on-site
            </div>
            <div>
              <strong>By Public Transit:</strong> Bus stop 5 minutes walk
            </div>
            <div>
              <strong>Hotel Pickup:</strong> Available for most beachfront hotels
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
