
import React, { useState, useMemo } from 'react';
import { VENUES } from '../constants';
import { ReservationRequest } from '../types';

interface ReservationFormProps {
  initialVenueId?: string;
  initialHallId?: string;
  onComplete: (data: ReservationRequest) => void;
}

const ReservationForm: React.FC<ReservationFormProps> = ({ initialVenueId, initialHallId, onComplete }) => {
  const [step, setStep] = useState(1);
  const today = new Date().toISOString().split('T')[0];
  
  const [formData, setFormData] = useState<ReservationRequest>({
    id: '',
    fullName: '',
    email: '',
    phone: '',
    venueId: initialVenueId || VENUES[0].id,
    hallId: initialHallId || VENUES[0].halls[0].id,
    date: today,
    timeSlot: 'Morning',
    guestCount: 100,
    eventType: 'Wedding',
    additionalServices: [],
    status: 'pending',
    createdAt: ''
  });

  const selectedVenue = VENUES.find(v => v.id === formData.venueId);
  const selectedHall = selectedVenue?.halls.find(h => h.id === formData.hallId);

  const availabilityData = useMemo(() => {
    const data: Record<string, { Morning: boolean; Evening: boolean }> = {};
    const startDate = new Date(formData.date || today);
    for (let i = 0; i < 7; i++) {
      const d = new Date(startDate);
      d.setDate(d.getDate() + i);
      const dateStr = d.toISOString().split('T')[0];
      const seed = (parseInt(formData.hallId.length.toString()) + d.getDate()) % 10;
      data[dateStr] = { Morning: seed > 2, Evening: seed !== 5 && seed !== 8 };
    }
    return data;
  }, [formData.date, formData.hallId, today]);

  const handleNext = () => {
    if (step === 3 && (!formData.fullName || !formData.phone)) {
      alert("Please fill in your name and phone number.");
      return;
    }
    setStep(step + 1);
  };
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete(formData);
  };

  const timeSlots: ('Morning' | 'Evening' | 'Full Day')[] = ['Morning', 'Evening', 'Full Day'];

  return (
    <div className="bg-white rounded-[2rem] shadow-2xl border border-slate-100 max-w-4xl mx-auto overflow-hidden animate-fadeIn">
      <div className="bg-slate-900 px-8 py-10 text-white flex justify-between items-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
          <i className="fa-solid fa-calendar-check text-9xl"></i>
        </div>
        <div className="relative z-10">
          <h2 className="text-3xl font-bold font-serif mb-1">Make a Reservation</h2>
          <p className="text-slate-400 text-sm font-medium tracking-wide">
            Step {step} — {step === 1 ? 'Venue Selection' : step === 2 ? 'Event Logistics' : 'Contact Information'}
          </p>
        </div>
        <div className="relative z-10 hidden sm:flex space-x-2">
          {[1, 2, 3].map(s => (
            <div key={s} className={`h-1.5 w-12 rounded-full transition-all duration-500 ${s <= step ? 'bg-amber-500' : 'bg-slate-700'}`}></div>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8 md:p-12">
        {step === 1 && (
          <div className="space-y-8 animate-slideUp">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Venue Location</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 transition-all outline-none font-medium"
                    value={formData.venueId}
                    onChange={(e) => {
                      const v = VENUES.find(v => v.id === e.target.value);
                      setFormData({...formData, venueId: e.target.value, hallId: v?.halls[0].id || ''});
                    }}
                  >
                    {VENUES.map(v => <option key={v.id} value={v.id}>{v.location}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Specific Hall</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 transition-all outline-none font-medium"
                    value={formData.hallId}
                    onChange={(e) => setFormData({...formData, hallId: e.target.value})}
                  >
                    {selectedVenue?.halls.map(h => <option key={h.id} value={h.id}>{h.name} ({h.capacity} max)</option>)}
                  </select>
                </div>
              </div>

              <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 flex flex-col justify-center text-center">
                <img src={selectedHall?.imageUrl} className="w-full h-48 object-cover rounded-2xl shadow-lg mb-4" alt="Hall" />
                <h4 className="font-bold text-slate-900 text-lg">{selectedHall?.name}</h4>
                <p className="text-amber-700 font-bold mt-2">₦{selectedHall?.basePrice.toLocaleString()} Base Rate</p>
              </div>
            </div>
            <div className="flex justify-end pt-4">
              <button type="button" onClick={handleNext} className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-amber-700 transition-all shadow-lg hover:-translate-y-0.5">
                Continue to Date & Time
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 animate-slideUp">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Event Date</label>
                  <input 
                    type="date" 
                    min={today}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Time Slot Preference</label>
                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map(slot => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setFormData({...formData, timeSlot: slot})}
                        className={`py-3 px-2 text-xs font-bold rounded-xl border transition-all ${
                          formData.timeSlot === slot 
                            ? 'bg-amber-600 text-white border-amber-600 shadow-md' 
                            : 'bg-white text-slate-600 border-slate-200 hover:border-amber-200'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Event Type</label>
                  <select 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                    value={formData.eventType}
                    onChange={(e) => setFormData({...formData, eventType: e.target.value})}
                  >
                    <option>Wedding Ceremony</option>
                    <option>Corporate Summit</option>
                    <option>Trade Fair / Exhibition</option>
                    <option>Gala Dinner</option>
                    <option>Cultural Festival</option>
                  </select>
                </div>
              </div>

              <div className="bg-slate-900 p-8 rounded-[2rem] text-white">
                <h4 className="text-sm font-bold mb-6 flex items-center gap-2 text-amber-500">
                  <i className="fa-solid fa-clock"></i> Weekly Availability Grid
                </h4>
                <div className="space-y-4 text-xs">
                  {/* Fix: Explicitly type entries to avoid unknown property access errors */}
                  {(Object.entries(availabilityData) as [string, { Morning: boolean; Evening: boolean }][]).map(([date, slots]) => (
                    <div key={date} className={`flex items-center justify-between p-2 rounded-lg ${date === formData.date ? 'bg-white/10' : ''}`}>
                      <span className="font-medium text-slate-300">
                        {new Date(date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', weekday: 'short' })}
                      </span>
                      <div className="flex gap-4">
                        <span className="flex items-center gap-1.5">
                          {/* Fix: slots is now correctly typed as { Morning: boolean; Evening: boolean } */}
                          <div className={`w-2 h-2 rounded-full ${slots.Morning ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                          Morn
                        </span>
                        <span className="flex items-center gap-1.5">
                          {/* Fix: slots is now correctly typed as { Morning: boolean; Evening: boolean } */}
                          <div className={`w-2 h-2 rounded-full ${slots.Evening ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>
                          Eve
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-between pt-6 border-t border-slate-100">
              <button type="button" onClick={handleBack} className="text-slate-500 font-bold hover:text-slate-900 transition-colors uppercase text-xs tracking-widest">
                <i className="fa-solid fa-chevron-left mr-2"></i> Venue
              </button>
              <button type="button" onClick={handleNext} className="bg-amber-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-amber-700 shadow-lg">
                Final Step: Contact
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 animate-slideUp">
            <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 flex items-start gap-4 mb-8">
              <i className="fa-solid fa-circle-info text-amber-600 mt-1"></i>
              <p className="text-sm text-amber-900 leading-relaxed">
                Afficents is a **strictly non-alcoholic** facility. By submitting this reservation, you agree to our house rules regarding catering and beverages.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Contact Name</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  placeholder="Full Name (e.g. Hajiya Sadiya Abubakar)"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Mobile Number</label>
                <input 
                  type="tel" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 focus:ring-2 focus:ring-amber-500 outline-none font-medium"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="flex justify-between pt-8 border-t border-slate-100">
              <button type="button" onClick={handleBack} className="text-slate-500 font-bold hover:text-slate-900 transition-colors uppercase text-xs tracking-widest">
                <i className="fa-solid fa-chevron-left mr-2"></i> Logistics
              </button>
              <button type="submit" className="bg-slate-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-amber-600 transition-all shadow-2xl flex items-center gap-3">
                Send Reservation Request
                <i className="fa-solid fa-paper-plane text-xs"></i>
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default ReservationForm;
