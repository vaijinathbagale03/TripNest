// src/app/models/booking.model.ts
export interface GuestInfo {
  name: string;
  dateOfBirth?: string;
}

export interface Booking {
  id?: string;
  tripId: string;
  tripTitle?: string;
  guestInfo: GuestInfo[];
  billingInfo: {
    street: string;
    postcode?: string;
    city: string;
    country?: string;
  };
  contact: {
    email: string;
    phone?: string;
  };
  dates: { from: string; to: string };
  guests: number;
  rooms?: number;
  totalPrice?: number;
}
