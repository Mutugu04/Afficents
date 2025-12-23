
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VenueExplorer from './components/VenueExplorer';
import ReservationForm from './components/BookingForm';
import ReservationProfile from './components/ReservationProfile';
import Gallery from './components/Gallery';
import Assistant from './components/Assistant';
import AdminPanel from './components/AdminPanel';
import { SERVICES, VENUES } from './constants';
import { ReservationRequest, ReservationStatus } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedHall, setSelectedHall] = useState<{ vId: string, hId: string } | null>(null);
  const [isReserved, setIsReserved] = useState(false);
  const [reservations, setReservations] = useState<ReservationRequest[]>([]);

  const handleReserveHall = (vId: string, hId: string) => {
    setSelectedHall({ vId, hId });
    setCurrentPage('make-reservation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onReservationComplete = (data: Omit<ReservationRequest, 'id' | 'status' | 'createdAt'>) => {
    const newReservation: ReservationRequest = {
      ...data,
      id: `RES-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    setReservations(prev => [newReservation, ...prev]);
    setIsReserved(true);
    setTimeout(() => {
      setIsReserved(false);
      setCurrentPage('home');
    }, 5000);
  };

  const updateReservationStatus = (id: string, status: ReservationStatus) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  if (currentPage === 'admin') {
    return (
      <AdminPanel 
        bookings={reservations} 
        onUpdateBooking={updateReservationStatus} 
        onExit={() => setCurrentPage('home')}
      />
    );
  }

  const renderPage = () => {
    if (isReserved) {
      return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center animate-fadeIn">
          <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mb-8">
            <i className="fa-solid fa-check"></i>
          </div>
          <h2 className="text-4xl font-bold mb-4">Reservation Received!</h2>
          <p className="text-xl text-slate-600 max-w-lg mx-auto mb-8">
            Thank you for choosing Afficents. Our team will review your reservation request and contact you within 24 hours to confirm availability and discuss details.
          </p>
          <button 
            onClick={() => setIsReserved(false)}
            className="bg-slate-900 text-white px-8 py-3 rounded-full font-bold"
          >
            Back to Home
          </button>
        </div>
      );
    }

    switch (currentPage) {
      case 'venues':
        return <VenueExplorer onBookHall={handleReserveHall} />;
      case 'reservations':
        return <ReservationProfile onAction={() => setCurrentPage('make-reservation')} />;
      case 'galleries':
        return <Gallery />;
      case 'make-reservation':
        return (
          <div className="py-20 px-4 bg-slate-50">
            <ReservationForm 
              initialVenueId={selectedHall?.vId} 
              initialHallId={selectedHall?.hId}
              onComplete={onReservationComplete} 
            />
          </div>
        );
      case 'services':
        return (
          <div className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Complete Event Management</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">From logistics to aesthetics, we provide end-to-end services to make your event seamless.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {SERVICES.map((s, idx) => (
                  <div key={idx} className="p-10 rounded-3xl border border-slate-100 hover:border-amber-200 hover:shadow-xl transition-all group bg-white">
                    <div className="w-16 h-16 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      <i className={`fa-solid ${s.icon} text-2xl`}></i>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900">{s.name}</h3>
                    <p className="text-slate-600 leading-relaxed">{s.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      default:
        return (
          <>
            <Hero onStartBooking={() => setCurrentPage('make-reservation')} />
            <VenueExplorer onBookHall={handleReserveHall} />
            <div className="py-24 bg-slate-900 text-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                  <div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-8 font-serif">Legacy of Excellence in Kano</h2>
                    <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                      Founded with a vision to provide world-class event hosting facilities, Afficents has become the benchmark for quality and sophistication in Kano State.
                    </p>
                    <div className="space-y-4">
                      {['Over 500+ Grand Weddings Hosted', 'Strategic GRA Locations', 'State-of-the-Art Security Systems', 'Professional Management Team'].map((item, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <i className="fa-solid fa-circle-check text-amber-500"></i>
                          <span className="text-slate-300 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="relative">
                    <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800" className="rounded-3xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="Excellence" />
                    <div className="absolute -bottom-10 -left-10 bg-amber-600 p-10 rounded-3xl hidden md:block">
                      <p className="text-5xl font-bold text-white">15+</p>
                      <p className="text-sm font-bold uppercase tracking-widest text-amber-100">Years Excellence</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar onNavigate={(page) => setCurrentPage(page)} />
      
      <main>
        {renderPage()}
      </main>

      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-1">
              <span className="text-3xl font-bold tracking-tighter text-amber-600">AFFICENTS</span>
              <p className="mt-6 text-slate-500 leading-relaxed">
                Kano's most trusted partner for events that matter. Elegance, luxury, and perfection in every detail.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-600">
                <li className="hover:text-amber-600 cursor-pointer" onClick={() => setCurrentPage('home')}>Home</li>
                <li className="hover:text-amber-600 cursor-pointer" onClick={() => setCurrentPage('venues')}>Our Venues</li>
                <li className="hover:text-amber-600 cursor-pointer" onClick={() => setCurrentPage('services')}>Services</li>
                <li className="hover:text-amber-600 cursor-pointer" onClick={() => setCurrentPage('reservations')}>Reservations</li>
                <li className="hover:text-amber-600 cursor-pointer" onClick={() => setCurrentPage('galleries')}>Galleries</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6 font-serif">Locations & Directions</h4>
              <ul className="space-y-4 text-slate-600 text-sm">
                {VENUES.map(venue => (
                  <li key={venue.id}>
                    <a 
                      href={venue.mapsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="group flex items-start gap-2 hover:text-amber-600 transition-colors"
                    >
                      <i className="fa-solid fa-map-pin mt-1 text-amber-500 group-hover:scale-125 transition-transform"></i>
                      <span>{venue.address}</span>
                    </a>
                  </li>
                ))}
                <li className="pt-2 border-t border-slate-200">
                  <span className="block font-bold text-slate-900">Contact:</span>
                  <span>+234 800 AFFICENTS</span>
                </li>
                <li>
                  <span className="block font-bold text-slate-900">Email:</span>
                  <span>info@afficents.com</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-6">Management</h4>
              <button 
                onClick={() => setCurrentPage('admin')}
                className="flex items-center gap-2 text-slate-500 hover:text-amber-600 transition-colors text-sm font-medium"
              >
                <i className="fa-solid fa-lock text-xs"></i> Staff Login
              </button>
            </div>
          </div>
          <div className="border-t border-slate-200 pt-8 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Afficents Event Centers Kano. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Assistant />
    </div>
  );
};

export default App;
