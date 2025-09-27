// src/app/services/booking.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Booking } from '../models/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private store: { code: string; booking: Booking; status: 'pending'|'confirmed'|'failed' }[] = [];

  createBooking(booking: Booking): Observable<{ reservationCode: string }> {
    const reservationCode = 'TN' + Math.random().toString(36).slice(2, 10).toUpperCase();
    this.store.push({ code: reservationCode, booking, status: 'pending' });
    return of({ reservationCode });
  }

  getBookingStatus(code: string): Observable<{ status: string; booking?: Booking }> {
    const found = this.store.find(b => b.code === code);
    if (!found) return of({ status: 'not_found' });
    return of({ status: found.status, booking: found.booking });
  }
}
