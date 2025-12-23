
import { Venue, VenueLocation, PastEvent } from './types';

export const VENUES: Venue[] = [
  {
    id: 'sultan-road',
    location: VenueLocation.SULTAN_ROAD,
    address: 'Sultan Road, Nassarawa GRA, Kano',
    description: 'Our flagship venue offering unparalleled luxury and sophistication in the heart of Nassarawa.',
    imageUrl: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Afficent+Event+Center+Sultan+Road+Kano',
    images: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=1200'
    ],
    reviews: [
      { id: 'r1', userName: 'Amina Bello', rating: 5, comment: 'The Grand Ballroom is simply breathtaking. The service was impeccable!', date: 'Jan 2024' },
      { id: 'r2', userName: 'Ibrahim K.', rating: 5, comment: 'Best event center in Kano. Very organized and secure.', date: 'Dec 2023' },
      { id: 'r3', userName: 'Hadiza Yusuf', rating: 4, comment: 'Elegant atmosphere, perfect for corporate events.', date: 'Feb 2024' }
    ],
    halls: [
      {
        id: 'sr-grand-ballroom',
        name: 'Grand Ballroom',
        capacity: 1200,
        description: 'A majestic hall with crystal chandeliers and state-of-the-art acoustics.',
        features: ['Full Air Conditioning', 'PA System', 'Stage Lighting', 'VIP Lounge Access'],
        imageUrl: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&q=80&w=800',
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800'
        ],
        basePrice: 750000
      },
      {
        id: 'sr-emerald-hall',
        name: 'Emerald Hall',
        capacity: 400,
        description: 'Perfect for medium-sized corporate events and private celebrations.',
        features: ['Projector & Screen', 'Modern Sound System', 'Private Entrance'],
        imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800'
        ],
        basePrice: 450000
      },
      {
        id: 'sr-executive-boardroom',
        name: 'Executive Boardroom',
        capacity: 50,
        description: 'Elegant space for high-level meetings and intimate dinners.',
        features: ['Smart TV', 'High-speed Wi-Fi', 'Coffee Station'],
        imageUrl: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800'
        ],
        basePrice: 150000
      }
    ]
  },
  {
    id: 'magajin-rumfa',
    location: VenueLocation.MAGAJIN_RUMFA,
    address: 'Magajin Rumfa Road, Kano',
    description: 'A contemporary facility designed for versatility, perfect for large-scale exhibitions and cultural events.',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Afficent+Event+Center+Magajin+Rumfa+Road+Kano',
    images: [
      'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1522413423274-9f41f87431e9?auto=format&fit=crop&q=80&w=1200'
    ],
    reviews: [
      { id: 'r4', userName: 'Musa Garba', rating: 5, comment: 'Huge space! We had over 2000 guests and it felt comfortable.', date: 'Nov 2023' },
      { id: 'r5', userName: 'Sarah L.', rating: 4, comment: 'Great for trade fairs. The parking is a huge plus.', date: 'Jan 2024' }
    ],
    halls: [
      {
        id: 'mr-royal-marquee',
        name: 'Royal Marquee',
        capacity: 2500,
        description: 'Our largest space, featuring an expansive open-plan layout for grand weddings and trade fairs.',
        features: ['Climate Control', 'Ample Parking', 'Backstage Suites', 'Security Detail'],
        imageUrl: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800'
        ],
        basePrice: 1200000
      },
      {
        id: 'mr-civic-hall',
        name: 'Civic Hall',
        capacity: 800,
        description: 'Traditional elegance meets modern functionality.',
        features: ['Elevated Stage', 'Bridal Room', 'Standard Sound System'],
        imageUrl: 'https://images.unsplash.com/photo-1543157145-f78c636d023d?auto=format&fit=crop&q=80&w=800',
        images: [
          'https://images.unsplash.com/photo-1543157145-f78c636d023d?auto=format&fit=crop&q=80&w=800'
        ],
        basePrice: 550000
      }
    ]
  }
];

export const SERVICES = [
  { name: 'Catering & Local Drinks', icon: 'fa-utensils', description: 'Gourmet local and continental dishes, featuring traditional refreshments like Zobo, Kunu, and premium mocktails.' },
  { name: 'Event Decoration', icon: 'fa-holly-berry', description: 'Transforming spaces with elegance and cultural sensitivity.' },
  { name: 'Security Services', icon: 'fa-shield-halved', description: 'Professional security for a safe and orderly event.' },
  { name: 'Audio/Visual', icon: 'fa-microphone-lines', description: 'Top-tier sound and visual equipment for presentations and ceremonies.' },
  { name: 'Photography', icon: 'fa-camera', description: 'Capturing your special moments with artistic flair.' },
  { name: 'Valet Parking', icon: 'fa-car', description: 'Convenient and secure parking for all your distinguished guests.' }
];

export const PAST_EVENTS: PastEvent[] = [
  {
    id: 'e1',
    title: 'The Al-Mansur Wedding',
    type: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
    description: 'A beautiful traditional ceremony featuring exquisite Northern Nigerian guest attire and refreshments.'
  },
  {
    id: 'e2',
    title: 'Dantata Anniversary',
    type: 'Gala',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    description: 'A corporate celebration of excellence and heritage, served with premium local mocktails.'
  },
  {
    id: 'e3',
    title: 'Royal Wedding Kano',
    type: 'Wedding',
    imageUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
    description: 'Breathtaking moments of a newly wedded couple in the Grand Ballroom.'
  },
  {
    id: 'e4',
    title: 'Guest Portraits',
    type: 'Exhibition',
    imageUrl: 'https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&q=80&w=800',
    description: 'Showcasing the elegance of our guests dressed in their finest attire.'
  }
];
