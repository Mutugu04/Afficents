
import React, { useState } from 'react';
import { VENUES, PAST_EVENTS } from '../constants';
import { VenueLocation, Review } from '../types';

const ImageCarousel: React.FC<{ images: string[] }> = ({ images }) => {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % images.length);
  const prev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);

  if (images.length === 1) return <img src={images[0]} className="w-full h-full object-cover rounded-3xl shadow-2xl" />;

  return (
    <div className="relative w-full h-full group overflow-hidden rounded-3xl shadow-2xl">
      <img 
        src={images[index]} 
        className="w-full h-full object-cover transition-opacity duration-500" 
        key={images[index]}
        alt="Venue view"
      />
      <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={prev} className="w-10 h-10 bg-white/50 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-all shadow">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <button onClick={next} className="w-10 h-10 bg-white/50 backdrop-blur rounded-full flex items-center justify-center hover:bg-white transition-all shadow">
          <i className="fa-solid fa-chevron-right"></i>
        </button>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <div key={i} className={`w-2 h-2 rounded-full transition-all ${i === index ? 'bg-amber-600 w-4' : 'bg-white/50'}`}></div>
        ))}
      </div>
    </div>
  );
};

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <i key={i} className={`fa-solid fa-star text-xs ${i < rating ? 'text-amber-500' : 'text-slate-200'}`}></i>
      ))}
    </div>
  );
};

const VenueExplorer: React.FC<{ onBookHall: (vId: string, hId: string) => void }> = ({ onBookHall }) => {
  const [activeVenue, setActiveVenue] = useState(VENUES[0]);

  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Distinguished Facilities</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Explore our premium venues and versatile halls across Kano's most elite locations.</p>
        </div>

        <div className="flex justify-center space-x-4 mb-12">
          {VENUES.map(venue => (
            <button
              key={venue.id}
              onClick={() => setActiveVenue(venue)}
              className={`px-8 py-3 rounded-full font-semibold transition-all ${
                activeVenue.id === venue.id 
                  ? 'bg-amber-600 text-white shadow-lg' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {venue.location}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 lg:order-1">
            <h3 className="text-3xl font-bold mb-6 text-slate-900 font-serif">{activeVenue.location}</h3>
            <div className="mb-6">
              <p className="text-lg text-slate-600 italic leading-relaxed flex items-center gap-2">
                <i className="fa-solid fa-location-dot text-amber-600"></i>
                {activeVenue.address}
              </p>
              <a 
                href={activeVenue.mapsUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4 text-amber-600 font-bold text-sm hover:text-amber-700 transition-colors group"
              >
                <i className="fa-solid fa-map-location-dot transition-transform group-hover:scale-110"></i>
                Get Directions on Google Maps
              </a>
            </div>
            <p className="text-slate-700 text-lg mb-8 leading-relaxed">
              {activeVenue.description}
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                <span className="block text-3xl font-bold text-amber-700 mb-1">{activeVenue.halls.length}</span>
                <span className="text-sm font-semibold uppercase text-amber-600 tracking-wider">Available Halls</span>
              </div>
              <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                <span className="block text-3xl font-bold text-amber-700 mb-1">
                  {Math.max(...activeVenue.halls.map(h => h.capacity))}+
                </span>
                <span className="text-sm font-semibold uppercase text-amber-600 tracking-wider">Max Capacity</span>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2 aspect-video">
            <ImageCarousel images={activeVenue.images} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {activeVenue.halls.map(hall => (
            <div key={hall.id} className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:shadow-2xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={hall.imageUrl} 
                  alt={hall.name} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-amber-800">
                  <i className="fa-solid fa-users mr-1"></i> {hall.capacity} Guests
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-bold mb-3 text-slate-900">{hall.name}</h4>
                <p className="text-slate-600 mb-6 line-clamp-2">{hall.description}</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {hall.features.slice(0, 3).map(feature => (
                    <span key={feature} className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 px-2 py-1 rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                <button 
                  onClick={() => onBookHall(activeVenue.id, hall.id)}
                  className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-amber-600 transition-colors shadow-lg"
                >
                  Make Reservation
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-50 rounded-[3rem] p-12 mb-32 border border-slate-100">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4 font-serif">Guest Experiences</h3>
            <p className="text-slate-500">What our clients say about hosting their moments at {activeVenue.location}.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activeVenue.reviews.map(review => (
              <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col justify-between">
                <div>
                  <StarRating rating={review.rating} />
                  <p className="text-slate-600 italic mt-4 text-sm leading-relaxed">"{review.comment}"</p>
                </div>
                <div className="mt-6 pt-6 border-t border-slate-50 flex justify-between items-center">
                  <span className="font-bold text-slate-900 text-sm">{review.userName}</span>
                  <span className="text-slate-400 text-[10px] uppercase font-bold tracking-widest">{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4 font-serif">Event Galleries</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">A glimpse into the beautiful celebrations, exquisite guests, and happy couples who have chosen Afficents.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PAST_EVENTS.map(event => (
              <div key={event.id} className="relative group h-96 overflow-hidden rounded-2xl shadow-lg">
                <img 
                  src={event.imageUrl} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  alt={event.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">{event.type}</span>
                  <h4 className="text-white font-bold text-lg mb-2">{event.title}</h4>
                  <p className="text-slate-300 text-xs leading-relaxed">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VenueExplorer;
