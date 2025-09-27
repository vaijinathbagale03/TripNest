// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { OfferComponent } from './pages/offer/offer.component';
import { BookingComponent } from './pages/booking/booking.component';
import { FaqComponent } from './pages/faq/faq.component';

export const appRoutes: Routes = [
  { path: '', component: HomeComponent, title: 'TripNext — Home' },

  { path: 'offer', component: OfferComponent, title: 'TripNext — Offers' },
  { path: 'offer/:id', component: OfferComponent, title: 'TripNext — Offer' },
  { path: 'booking', component: BookingComponent, title: 'TripNext — Booking' },
  { path: 'faq', component: FaqComponent, title: 'TripNext — FAQ' },
  { path: '**', redirectTo: '' }
];
