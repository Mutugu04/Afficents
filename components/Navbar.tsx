
import React, { useState } from 'react';

const Navbar: React.FC<{ onNavigate: (page: string) => void }> = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Venues', id: 'venues' },
    { name: 'Services', id: 'services' },
    { name: 'Reservations', id: 'reservations' },
    { name: 'Galleries', id: 'galleries' }
  ];

  return (
    <nav className="sticky top-0 z-50 glass-morphism border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <span className="text-3xl font-bold tracking-tighter text-amber-600">AFFICENTS</span>
            <div className="ml-2 w-1 h-8 bg-amber-600 hidden sm:block"></div>
            <span className="ml-2 text-xs font-semibold uppercase tracking-widest text-slate-500 hidden sm:block leading-tight">
              Kano's Premier<br/>Event Centers
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="text-slate-600 hover:text-amber-600 font-medium transition-colors"
              >
                {item.name}
              </button>
            ))}
            <button 
              onClick={() => onNavigate('make-reservation')}
              className="bg-amber-600 text-white px-6 py-2.5 rounded-full hover:bg-amber-700 transition-all shadow-lg hover:shadow-amber-200/50 font-bold"
            >
              Make Reservation
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 focus:outline-none">
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { onNavigate(item.id); setIsOpen(false); }}
                className="block w-full text-left px-3 py-4 text-base font-medium text-slate-600 hover:text-amber-600 hover:bg-slate-50 border-b border-slate-100 last:border-0"
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => { onNavigate('make-reservation'); setIsOpen(false); }}
              className="block w-full text-center mt-4 bg-amber-600 text-white px-3 py-4 text-base font-bold rounded-xl"
            >
              Make Reservation
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
