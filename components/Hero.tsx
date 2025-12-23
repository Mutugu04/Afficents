
import React from 'react';

const Hero: React.FC<{ onStartBooking: () => void }> = ({ onStartBooking }) => {
  return (
    <div className="relative h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1920" 
          alt="Afficents Event Center" 
          className="w-full h-full object-cover brightness-[0.4]"
        />
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white z-10">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 max-w-3xl leading-tight">
          Where Your Dream Events <span className="text-amber-400">Come to Life</span>
        </h1>
        <p className="text-xl md:text-2xl mb-10 max-w-2xl text-slate-200 font-light">
          Afficents offers Kano's most prestigious venues for weddings, corporate summits, and cultural celebrations at Sultan Road and Magajin Rumfa.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={onStartBooking}
            className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-full text-lg font-semibold transition-all shadow-xl"
          >
            Make a Reservation
          </button>
          <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-4 rounded-full text-lg font-semibold transition-all">
            Explore Venues
          </button>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <i className="fa-solid fa-chevron-down text-white text-2xl"></i>
      </div>
    </div>
  );
};

export default Hero;
