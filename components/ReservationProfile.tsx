
import React from 'react';
import { VENUES } from '../constants';

const ReservationProfile: React.FC<{ onAction: () => void }> = ({ onAction }) => {
  return (
    <div className="py-24 bg-white animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 font-serif">Reservation Hub</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Understand our booking process and explore capacity tiers for Afficents Sultan Road and Magajin Rumfa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-24">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <i className="fa-solid fa-list-check text-amber-600"></i>
              Booking Profile & Process
            </h2>
            <div className="space-y-8">
              {[
                { step: '01', title: 'Consultation & Inquiry', desc: 'Browse our facilities online or speak with our AI Concierge to find the perfect space for your guest count.' },
                { step: '02', title: 'Self-Booking Request', desc: 'Use our online reservation form to submit your preferred date, venue, and event details. All dates are subject to management confirmation.' },
                { step: '03', title: 'Verification & Pricing', desc: 'Our team reviews your request within 24 hours. We will contact you with specific pricing based on your chosen services and event type.' },
                { step: '04', title: 'Final Confirmation', desc: 'A reservation is only confirmed upon receipt of the deposit and signing of the event agreement.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-6 group">
                  <span className="text-3xl font-bold text-amber-200 group-hover:text-amber-600 transition-colors font-serif">{item.step}</span>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <i className="fa-solid fa-calendar-days text-9xl"></i>
            </div>
            <h3 className="text-2xl font-bold mb-6 relative z-10">Quick Action</h3>
            <p className="text-slate-400 mb-8 leading-relaxed relative z-10">
              Ready to host your event with us? Start your self-booking process now and our team will get back to you shortly.
            </p>
            <button 
              onClick={onAction}
              className="w-full bg-amber-600 hover:bg-amber-700 text-white py-4 rounded-2xl font-bold transition-all shadow-xl hover:-translate-y-1 relative z-10"
            >
              Make Reservation Now
            </button>
            <div className="mt-12 pt-8 border-t border-slate-800 relative z-10">
              <p className="text-xs text-slate-500 uppercase font-bold tracking-widest mb-4">Support Line</p>
              <p className="text-lg font-bold">+234 800 AFFICENTS</p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-24 mb-24">
          <h2 className="text-2xl font-bold text-slate-900 mb-10 text-center font-serif">Venue Capacity & Pricing Tiers</h2>
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[600px]">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Venue</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Hall Name</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Guest Capacity</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Base Price (₦)</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-right">Location</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {VENUES.map(venue => 
                    venue.halls.map(hall => (
                      <tr key={hall.id} className="hover:bg-slate-50/50 group transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900">{venue.location}</td>
                        <td className="px-6 py-4 text-slate-600">{hall.name}</td>
                        <td className="px-6 py-4 text-slate-600 text-center">{hall.capacity.toLocaleString()} Guests</td>
                        <td className="px-6 py-4 text-amber-700 font-bold">₦{hall.basePrice.toLocaleString()}</td>
                        <td className="px-6 py-4 text-right">
                          <a 
                            href={venue.mapsUrl} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-bold text-xs bg-amber-50 px-3 py-1.5 rounded-full transition-all group-hover:shadow-md"
                          >
                            <i className="fa-solid fa-location-arrow"></i>
                            Map
                          </a>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-6 text-sm text-slate-400 italic text-center">
            * Base prices cover hall rental only. Additional services like catering, security, and decoration are quoted separately.
          </p>
        </div>

        <div className="bg-amber-50 rounded-[3rem] p-12 text-center border border-amber-100">
          <h2 className="text-3xl font-bold text-slate-900 mb-6 font-serif">Important Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <i className="fa-solid fa-ban-smoking text-2xl text-amber-600 mb-4"></i>
              <h4 className="font-bold mb-2">Non-Alcoholic</h4>
              <p className="text-sm text-slate-600">Afficents is a strictly alcohol-free facility. We specialize in premium local refreshments.</p>
            </div>
            <div className="p-6">
              <i className="fa-solid fa-shield-halved text-2xl text-amber-600 mb-4"></i>
              <h4 className="font-bold mb-2">Secure Premises</h4>
              <p className="text-sm text-slate-600">Both Sultan Road and Magajin Rumfa feature state-of-the-art surveillance and 24/7 security.</p>
            </div>
            <div className="p-6">
              <i className="fa-solid fa-clock text-2xl text-amber-600 mb-4"></i>
              <h4 className="font-bold mb-2">Timely Booking</h4>
              <p className="text-sm text-slate-600">We recommend reserving your date at least 3 months in advance for peak wedding seasons.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationProfile;
