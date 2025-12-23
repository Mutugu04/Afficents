
export enum VenueLocation {
  SULTAN_ROAD = 'Sultan Road',
  MAGAJIN_RUMFA = 'Magajin Rumfa Road'
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Hall {
  id: string;
  name: string;
  capacity: number;
  description: string;
  features: string[];
  imageUrl: string;
  images: string[];
  basePrice: number;
}

export interface Venue {
  id: string;
  location: VenueLocation;
  address: string;
  description: string;
  halls: Hall[];
  imageUrl: string;
  images: string[];
  mapsUrl: string;
  reviews: Review[];
}

export type ReservationStatus = 'pending' | 'confirmed' | 'cancelled';

export interface ReservationRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  venueId: string;
  hallId: string;
  date: string;
  timeSlot: 'Morning' | 'Evening' | 'Full Day';
  guestCount: number;
  eventType: string;
  additionalServices: string[];
  status: ReservationStatus;
  createdAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface PastEvent {
  id: string;
  title: string;
  type: string;
  imageUrl: string;
  description: string;
}
