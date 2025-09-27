// src/app/pages/offer/offer.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { Trip } from '../../models/trip.model';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface TripWithColor extends Trip {
  cardColor: string;
}

@Component({
  selector: 'app-offer',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    FormsModule
  ],
  templateUrl: './offer.component.html',
  styleUrls: ['./offer.component.scss']
})
export class OfferComponent implements OnInit {

  // trips: Trip[] = [];
  selectedTrip?: Trip;

  // 🔹 Dropdown options
  prices: string[] = ['< $500', '$500 - $1000', '$1000 - $2000', '> $2000'];
  transferTypes: string[] = ['Flight', 'Train', 'Bus', 'Car'];
  locations: string[] = ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Chennai'];
  guests: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  dates: string[] = [
    '2025-09-05',
    '2025-09-10',
    '2025-09-15',
    '2025-09-20'
  ];
trips: TripWithColor[] = []; 

  // 🔹 Selected values
  selectedPrice?: string;
  selectedTransfer?: string;
  selectedLocation?: string;
  selectedGuest?: number;
  selectedDate?: string;

  // 🔹 Dropdown toggle
  isOpen: boolean = false;

  // 🔹 Predefined background color palette for cards
  cardColors: string[] = ['#e86e42', '#cbbd7a', '#91a58d', '#4a8fb8'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private tripService: TripService
  ) {}

  ngOnInit(): void {
    // 🔹 Instead of calling API first, preload local sample trips
    this.trips = [
      {
        id: '1',
        title: 'Goa Beach Getaway',
        location: 'Goa, India',
        startDate: new Date(2025, 5, 15),
        endDate: new Date(2025, 5, 20),
        priceFrom: 299,
        currency: '₹',
        images: ['goa.jpg'],
        cardColor: this.cardColors[0]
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
        cardColor: this.cardColors[1]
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
        cardColor: this.cardColors[2]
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
        cardColor: this.cardColors[3]
      }
    ];

    // 🔹 Keep your dynamic API loading logic intact
    this.route.params.subscribe(p => {
      const id = p['id'];
      if (id) {
        this.tripService.getTripById(id).subscribe(t => {
          if (!t) {
            this.router.navigate(['/offer']);
            return;
          }
               this.selectedTrip = {
            ...t,
            cardColor: this.cardColors[0]
          };
        });
      } else {
        this.selectedTrip = undefined;
        this.route.queryParams.subscribe(q => {
          this.tripService.getTrips({ q: q['q'] })
            .subscribe(list => {
              this.trips = list.map((trip, idx) => ({
                ...trip,
                cardColor: this.cardColors[idx % this.cardColors.length]
              }));
            });
        });
      }
    });
  }

  // 🔹 Loader with filters
  loadTrips(query?: string, filters: any = {}): void {
    this.tripService.getTrips({ q: query, ...filters })
      .subscribe(list => {
        this.trips = list.map((trip, idx) => ({
          ...trip,
          cardColor: this.cardColors[idx % this.cardColors.length]
        }));
      });
  }

  // 🔹 Update trips when filter changes
  onFilterChange(): void {
    const filters = {
      price: this.selectedPrice,
      transfer: this.selectedTransfer,
      location: this.selectedLocation,
      guests: this.selectedGuest,
      date: this.selectedDate
    };
    console.log('Filters applied:', filters);
    this.loadTrips(undefined, filters);
  }

  // 🔹 Open booking page
  openBooking(trip: Trip): void {
    this.router.navigate(['/booking'], { queryParams: { tripId: trip.id } });
  }

  // 🔹 Toggle for custom dropdown
  toggleDropdown(): void {
    this.isOpen = !this.isOpen;
  }
}

