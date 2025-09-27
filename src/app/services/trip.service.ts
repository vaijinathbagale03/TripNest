// src/app/services/trip.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Trip } from '../models/trip.model';

interface TripWithColor extends Trip {
  cardColor: string;
}

@Injectable({ providedIn: 'root' })
export class TripService {
  private trips: Trip[] = [
      {
        id: '1',
        title: 'Goa Beach Getaway',
        location: 'Goa, India',
        startDate: new Date(2025, 5, 15),
        endDate: new Date(2025, 5, 20),
        priceFrom: 299,
        currency: '₹',
        images: ['goa.jpg'],
       
      },
      {
        id: '2',
        title: 'Romantic Paris Escape',
        location: 'Paris, France',
        startDate: new Date(2025, 6, 10),
        endDate: new Date(2025, 6, 15),
        priceFrom: 799,
        currency: '€',
        images: ['paris.jpg'],
     
      },
      {
        id: '3',
        title: 'Adventure in Ladakh',
        location: 'Ladakh, India',
        startDate: new Date(2025, 7, 5),
        endDate: new Date(2025, 7, 12),
        priceFrom: 499,
        currency: '₹',
        images: ['ladakh.jpg'],
  
      },
      {
        id: '4',
        title: 'New York City Lights',
        location: 'New York, USA',
        startDate: new Date(2025, 8, 1),
        endDate: new Date(2025, 8, 7),
        priceFrom: 999,
        currency: '$',
        images: ['newyork.jpg'],
     
      }
    ];
  cardColors: string[] = ['#FFCDD2', '#C8E6C9', '#BBDEFB', '#FFE082'];



  getTrips(filters?: { q?: string; category?: string }): Observable<Trip[]> {
    if (!filters) return of(this.trips);
    const q = (filters.q || '').toLowerCase();
    const cat = filters.category;
    const filtered = this.trips.filter(t => {
      const byQ = !q || t.title.toLowerCase().includes(q) || t.location.toLowerCase().includes(q);
      const byC = !cat || t.category === cat;
      return byQ && byC;
    });
    return of(filtered);
  }

  getTripById(id: string): Observable<Trip | undefined> {
    return of(this.trips.find(t => t.id === id));
  }

  getLastMinuteTrips(): Observable<Trip[]> {
    return of(this.trips);
  }
}
