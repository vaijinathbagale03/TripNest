// src/app/models/trip.model.ts
export interface Trip {
endDate: string|number|Date;
startDate: string|number|Date;
  id: string;
  title: string;
  subtitle?: string;
  location: string;
  category?: string;
  priceFrom: number;
  currency?: string;
  rating?: number;
  nights?: number;
  images: string[];
  amenities?: string[];
  description?: string;
  availability?: { date: string; price: number }[];
  // Add this 👇
  cardColor?: string;
  
}
export interface TripWithColor extends Trip {
  cardColor: string;
}
