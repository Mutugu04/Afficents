
import React, { useState } from 'react';
import { ReservationRequest, ReservationStatus } from '../types';
import { VENUES, PAST_EVENTS } from '../constants';

interface AdminPanelProps {
  bookings: ReservationRequest[];
  onUpdateBooking: (id: string, status: ReservationStatus) => void;
  onExit: () => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ bookings, onUpdateBooking, onExit }) => {
  const DEFAULT_PWD = 'afficents2024';
  const PWD_KEY = 'afficents_admin_password';

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<'reservations' | 'gallery'>('reservations');
  const [view, setView] = useState<'login' | 'reset'>('login');
  const [newPassword, setNewPassword] = useState('');
  const [resetSuccess, setResetSuccess] = useState(false);

  const getStoredPassword = () => localStorage.getItem(PWD_KEY) || DEFAULT_PWD;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === getStoredPassword()) {
      setIsLoggedIn(true);
    } else {
      alert('Incorrect Password.');
    }
  };

  const getHallName = (venueId: string, hallId: string) => {
    const venue = VENUES.find(v => v.id === venueId);
    const hall = venue?.halls.find(h => h.id === hallId);
    return hall?.name || hallId;
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 shadow-2xl animate-fadeIn">
          <div className="text-center mb-10">
            <span className="text-4xl font-bold tracking-tighter text-amber-600 mb-2 block">AFFICENTS</span>
            <h1 className="text-2xl font-bold text-slate-900 font-serif">Staff Management</h1>
            <p className="text-slate-400 text-sm mt-2">Secure administrative access</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Access Key</label>
              <input 
                type="password" 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-amber-600 transition-all shadow-xl">
              Authorize Entry
            </button>
            <button type="button" onClick={onExit} className="w-full text-slate-400 font-bold text-xs uppercase hover:text-slate-600 transition-colors">
              Return to Site
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <div className="w-72 bg-slate-900 text-white hidden lg:flex flex-col border-r border-slate-800">
        <div className="p-8 border-b border-slate-800">
          <span className="text-2xl font-bold tracking-tighter text-amber-500">AFFICENTS</span>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Terminal Active</p>
          </div>
        </div>
        <nav className="flex-1 px-4 py-8 space-y-3">
          <button 
            onClick={() => setActiveTab('reservations')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'reservations' ? 'bg-amber-600 shadow-lg shadow-amber-600/20' : 'hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-calendar-check text-lg"></i>
            <span className="font-bold">Bookings</span>
          </button>
          <button 
            onClick={() => setActiveTab('gallery')}
            className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all ${activeTab === 'gallery' ? 'bg-amber-600 shadow-lg shadow-amber-600/20' : 'hover:bg-slate-800'}`}
          >
            <i className="fa-solid fa-images text-lg"></i>
            <span className="font-bold">Media Hub</span>
          </button>
        </nav>
        <div className="p-8 border-t border-slate-800 bg-slate-950/50">
          <button onClick={() => setIsLoggedIn(false)} className="text-slate-400 hover:text-white text-xs font-bold uppercase flex items-center gap-3 tracking-widest transition-colors">
            <i className="fa-solid fa-right-from-bracket"></i> End Session
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <header className="bg-white border-b border-slate-200 px-10 py-6 flex justify-between items-center shrink-0">
          <div className="lg:hidden">
             <span className="text-xl font-bold tracking-tighter text-amber-600">AFFICENTS</span>
          </div>
          <div className="hidden lg:block">
            <h2 className="text-2xl font-bold text-slate-900 font-serif">
              {activeTab === 'reservations' ? 'Client Reservations' : 'Gallery Management'}
            </h2>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex flex-col text-right hidden sm:block">
               <span className="text-sm font-bold text-slate-900 leading-none">Management Console</span>
               <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Superuser</span>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
               <i className="fa-solid fa-user-tie"></i>
             </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-10">
          {activeTab === 'reservations' ? (
            <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm animate-fadeIn">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 border-b border-slate-200">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client Identity</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selected Hall</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Schedule</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bookings.map(booking => (
                      <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="font-bold text-slate-900">{booking.fullName}</div>
                          <div className="text-xs text-slate-500 font-medium">{booking.phone}</div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="text-sm font-bold text-slate-700">{getHallName(booking.venueId, booking.hallId)}</div>
                          <div className="text-[10px] text-slate-400 font-bold uppercase">
                            {VENUES.find(v => v.id === booking.venueId)?.location}
                          </div>
                        </td>
                        <td className="px-8 py-5">
                          <div className="text-sm font-medium text-slate-700">{booking.date}</div>
                          <div className="text-xs text-amber-600 font-bold">{booking.timeSlot}</div>
                        </td>
                        <td className="px-8 py-5">
                          <span className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block ${
                            booking.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' :
                            booking.status === 'cancelled' ? 'bg-rose-50 text-rose-700' :
                            'bg-amber-50 text-amber-700'
                          }`}>
                            {booking.status}
                          </span>
                        </td>
                        <td className="px-8 py-5 text-right space-x-2">
                          {booking.status === 'pending' && (
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-2">
                              <button 
                                onClick={() => onUpdateBooking(booking.id, 'confirmed')}
                                className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-lg transition-colors shadow-md"
                                title="Confirm Booking"
                              >
                                <i className="fa-solid fa-check"></i>
                              </button>
                              <button 
                                onClick={() => onUpdateBooking(booking.id, 'cancelled')}
                                className="bg-rose-500 hover:bg-rose-600 text-white p-2 rounded-lg transition-colors shadow-md"
                                title="Cancel Booking"
                              >
                                <i className="fa-solid fa-xmark"></i>
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                    {bookings.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-8 py-32 text-center text-slate-400">
                          <div className="flex flex-col items-center">
                            <i className="fa-solid fa-inbox text-5xl mb-6 opacity-20"></i>
                            <p className="font-bold text-lg text-slate-500">No Reservations Yet</p>
                            <p className="text-sm max-w-xs mx-auto mt-2">New client bookings from the website will appear here for management approval.</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 animate-fadeIn">
              <div className="border-2 border-dashed border-slate-200 rounded-[2.5rem] flex flex-col items-center justify-center p-12 bg-white hover:border-amber-400 hover:bg-amber-50/30 transition-all cursor-pointer group">
                <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 group-hover:bg-amber-500 group-hover:text-white transition-all">
                  <i className="fa-solid fa-plus text-2xl"></i>
                </div>
                <p className="font-bold text-slate-900 uppercase text-xs tracking-widest">Upload Media</p>
              </div>
              {PAST_EVENTS.map(event => (
                <div key={event.id} className="bg-white p-5 rounded-[2.5rem] border border-slate-200 group relative shadow-sm hover:shadow-xl transition-all">
                  <div className="relative overflow-hidden rounded-2xl mb-4 h-56">
                    <img src={event.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={event.title} />
                    <div className="absolute top-3 right-3 flex gap-2">
                       <button className="w-8 h-8 bg-white/90 backdrop-blur rounded-full text-rose-500 shadow-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <i className="fa-solid fa-trash-can text-xs"></i>
                       </button>
                    </div>
                  </div>
                  <h4 className="font-bold text-slate-900">{event.title}</h4>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">{event.type}</span>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminPanel;
