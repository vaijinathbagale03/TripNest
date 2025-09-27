// src/app/pages/booking/booking.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { TripService } from '../../services/trip.service';
import { BookingService } from '../../services/booking.service';
import { Trip } from '../../models/trip.model';
import { Booking } from '../../models/booking.model';
import { ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, MatSnackBarModule, MatCardModule, MatIconModule,
    MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent implements OnInit {
  trip?: Trip;
  bookingForm: FormGroup<any>;
  submitting = false;

  constructor(
    private route: ActivatedRoute,
    private tripService: TripService,
    private bookingService: BookingService,
    private fb: FormBuilder,
    private router: Router,
    private snack: MatSnackBar
  ) {
    this.bookingForm = this.fb.group({
      tripId: [''],
      guests: [2, [Validators.required, Validators.min(1)]],
      dates: this.fb.group({ from: ['', Validators.required], to: ['', Validators.required] }),
      guestInfo: this.fb.array([]),
      billingInfo: this.fb.group({
        street: ['', Validators.required],
        postcode: [''],
        city: ['', Validators.required],
        country: ['']
      }),
      contact: this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        phone: ['']
      })
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(q => {
      const tripId = q['tripId'];
      if (tripId) {
        this.bookingForm.patchValue({ tripId });
        this.tripService.getTripById(tripId).subscribe(t => this.trip = t);
      }
    });
    this.addGuest();
  }

 
get guestArray(): FormArray {
  return this.bookingForm.get('guestInfo') as FormArray;
}

get billingInfo(): FormGroup {
  return this.bookingForm.get('billingInfo') as FormGroup;
}

get contactInfo(): FormGroup {
  return this.bookingForm.get('contact') as FormGroup;
}

  addGuest() {
    this.guestArray.push(this.fb.group({
      name: ['', Validators.required],
      dateOfBirth: ['']
    }));
  }

  removeGuest(i: number) {
    this.guestArray.removeAt(i);
  }

  submit() {
    if (this.bookingForm.invalid) {
      this.snack.open('Please fill required fields', 'Close', { duration: 2000 });
      return;
    }
    const payload: Booking = {
      tripId: this.bookingForm.value.tripId,
      tripTitle: this.trip?.title,
      guestInfo: this.bookingForm.value.guestInfo,
      billingInfo: this.bookingForm.value.billingInfo,
      contact: this.bookingForm.value.contact,
      dates: this.bookingForm.value.dates,
      guests: this.bookingForm.value.guests
    };
    this.submitting = true;
    this.bookingService.createBooking(payload).subscribe({
      next: res => {
        this.submitting = false;
        this.snack.open('Booking created: ' + res.reservationCode, 'Close', { duration: 3000 });
        this.router.navigate(['/']);
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Booking failed', 'Close', { duration: 2000 });
      }
    });
  }
}
