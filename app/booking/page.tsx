'use client';

import { useState } from 'react';

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [participants, setParticipants] = useState([{ name: '', email: '', phone: '', certification: 'None', medical: false }]);
  const [addOns, setAddOns] = useState({ photos: false, equipment: false, transport: false });

  const timeSlots = ['8:00 AM', '10:00 AM', '12:00 PM', '2:00 PM', '4:00 PM'];
  const certificationLevels = ['None', 'Discover Scuba', 'Open Water', 'Advanced', 'Rescue Diver', 'Divemaster'];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const addParticipant = () => {
    setParticipants([...participants, { name: '', email: '', phone: '', certification: 'None', medical: false }]);
  };

  const updateParticipant = (index: number, field: string, value: any) => {
    const updated = [...participants];
    updated[index] = { ...updated[index], [field]: value };
    setParticipants(updated);
  };

  const removeParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    let base = 150;
    if (addOns.photos) base += 30;
    if (addOns.equipment) base += 40;
    if (addOns.transport) base += 25;
    return base * participants.length;
  };

  return (
    <div className="min-h-screen p-6">
      <div className="section max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= s ? 'bg-primary text-black' : 'bg-card text-muted'}`}>
                  {s}
                </div>
                {s < 4 && <div className={`flex-1 h-1 mx-2 ${step > s ? 'bg-primary' : 'bg-card'}`} />}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-muted">
            <span>Select Date & Time</span>
            <span>Participant Info</span>
            <span>Add-ons</span>
            <span>Confirmation</span>
          </div>
        </div>

        {/* Step 1: Date & Time */}
        {step === 1 && (
          <div className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Select Date & Time</h2>
            
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Preferred Date</label>
              <input
                type="date"
                className="w-full bg-card border border-card-border rounded-lg px-4 py-3"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Available Time Slots</label>
              <div className="grid grid-cols-3 gap-3">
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

            <div className="flex justify-between">
              <button className="glass px-6 py-3 rounded-xl" disabled>
                Back
              </button>
              <button
                className="cta px-6 py-3"
                onClick={handleNext}
                disabled={!selectedDate || !selectedTime}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Participant Info */}
        {step === 2 && (
          <div className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Participant Information</h2>
            
            {participants.map((p, index) => (
              <div key={index} className="mb-6 p-4 bg-card rounded-lg">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold">Participant {index + 1}</h3>
                  {participants.length > 1 && (
                    <button
                      className="text-red-400 hover:text-red-300 text-sm"
                      onClick={() => removeParticipant(index)}
                    >
                      Remove
                    </button>
                  )}
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Full Name</label>
                    <input
                      type="text"
                      className="w-full bg-card border border-card-border rounded-lg px-4 py-2"
                      value={p.name}
                      onChange={(e) => updateParticipant(index, 'name', e.target.value)}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full bg-card border border-card-border rounded-lg px-4 py-2"
                      value={p.email}
                      onChange={(e) => updateParticipant(index, 'email', e.target.value)}
                      placeholder="email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Phone</label>
                    <input
                      type="tel"
                      className="w-full bg-card border border-card-border rounded-lg px-4 py-2"
                      value={p.phone}
                      onChange={(e) => updateParticipant(index, 'phone', e.target.value)}
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Certification Level</label>
                    <select
                      className="w-full bg-card border border-card-border rounded-lg px-4 py-2"
                      value={p.certification}
                      onChange={(e) => updateParticipant(index, 'certification', e.target.value)}
                    >
                      {certificationLevels.map((level) => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="mt-4">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      className="w-4 h-4"
                      checked={p.medical}
                      onChange={(e) => updateParticipant(index, 'medical', e.target.checked)}
                    />
                    <span className="text-sm">I confirm I am medically fit to dive</span>
                  </label>
                </div>
              </div>
            ))}

            <button
              className="w-full glass px-4 py-3 rounded-lg mb-6"
              onClick={addParticipant}
            >
              + Add Another Participant
            </button>

            <div className="flex justify-between">
              <button className="glass px-6 py-3 rounded-xl" onClick={handleBack}>
                Back
              </button>
              <button
                className="cta px-6 py-3"
                onClick={handleNext}
                disabled={participants.some(p => !p.name || !p.email || !p.phone || !p.medical)}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Add-ons */}
        {step === 3 && (
          <div className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold mb-6">Enhance Your Experience</h2>
            
            <div className="space-y-4 mb-6">
              <label className="flex items-center justify-between p-4 bg-card rounded-lg cursor-pointer hover:bg-card/80">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    checked={addOns.photos}
                    onChange={(e) => setAddOns({ ...addOns, photos: e.target.checked })}
                  />
                  <div>
                    <div className="font-semibold">Underwater Photos & Videos</div>
                    <div className="text-sm text-muted">Professional photographer captures your dive</div>
                  </div>
                </div>
                <span className="font-bold text-primary">+$30</span>
              </label>

              <label className="flex items-center justify-between p-4 bg-card rounded-lg cursor-pointer hover:bg-card/80">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    checked={addOns.equipment}
                    onChange={(e) => setAddOns({ ...addOns, equipment: e.target.checked })}
                  />
                  <div>
                    <div className="font-semibold">Premium Equipment Rental</div>
                    <div className="text-sm text-muted">High-end gear including dive computer</div>
                  </div>
                </div>
                <span className="font-bold text-primary">+$40</span>
              </label>

              <label className="flex items-center justify-between p-4 bg-card rounded-lg cursor-pointer hover:bg-card/80">
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    className="w-5 h-5"
                    checked={addOns.transport}
                    onChange={(e) => setAddOns({ ...addOns, transport: e.target.checked })}
                  />
                  <div>
                    <div className="font-semibold">Hotel Pickup & Drop-off</div>
                    <div className="text-sm text-muted">Convenient transport from your accommodation</div>
                  </div>
                </div>
                <span className="font-bold text-primary">+$25</span>
              </label>
            </div>

            <div className="bg-card rounded-lg p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total Amount</span>
                <span className="text-2xl font-bold text-primary">${calculateTotal()}</span>
              </div>
            </div>

            <div className="flex justify-between">
              <button className="glass px-6 py-3 rounded-xl" onClick={handleBack}>
                Back
              </button>
              <button className="cta px-6 py-3" onClick={handleNext}>
                Proceed to Confirmation
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="glass rounded-2xl p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold mb-2">Booking Confirmed!</h2>
              <p className="text-muted">Your diving adventure is all set. Check your email for details.</p>
            </div>

            <div className="bg-card rounded-lg p-4 mb-6">
              <h3 className="font-semibold mb-3">Booking Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Date:</span>
                  <span>{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Time:</span>
                  <span>{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Participants:</span>
                  <span>{participants.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Total Paid:</span>
                  <span className="font-bold text-primary">${calculateTotal()}</span>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-lg p-4 mb-6">
              <h3 className="font-semibold mb-3">What's Next?</h3>
              <ul className="space-y-2 text-sm text-muted">
                <li>• Check your email for booking confirmation</li>
                <li>• Complete medical questionnaire if required</li>
                <li>• Arrive 30 minutes before scheduled time</li>
                <li>• Bring swimwear and towel</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <button className="cta flex-1">Download Ticket</button>
              <button className="glass flex-1">Reschedule</button>
              <button className="glass flex-1">Contact Support</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
