
import React from 'react';
import { PAST_EVENTS } from '../constants';

const Gallery: React.FC = () => {
  return (
    <div className="py-24 bg-white animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 font-serif">Event Galleries</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Explore a collection of moments from past weddings, corporate events, and cultural celebrations hosted at Afficents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PAST_EVENTS.map(event => (
            <div key={event.id} className="group relative h-[400px] overflow-hidden rounded-3xl shadow-lg bg-slate-100">
              <img 
                src={event.imageUrl} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                alt={event.title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">{event.type}</span>
                <h3 className="text-white text-2xl font-bold mb-2">{event.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{event.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-slate-50 rounded-[3rem] border border-slate-100 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 font-serif">Want your event featured?</h2>
          <p className="text-slate-600 mb-8">Host your next milestone with Afficents and create memories that last a lifetime.</p>
          <div className="flex justify-center gap-4">
            <i className="fa-brands fa-instagram text-3xl text-slate-400 hover:text-amber-600 cursor-pointer transition-colors"></i>
            <i className="fa-brands fa-facebook text-3xl text-slate-400 hover:text-amber-600 cursor-pointer transition-colors"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Gallery;
