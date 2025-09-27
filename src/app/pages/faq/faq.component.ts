// src/app/pages/faq/faq.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule, MatExpansionModule, MatListModule],
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent {
  sections = [
    {
      title: 'Bookings',
      items: [
        { q: 'Why has the price for the trip changed?', a: 'Prices may change due to availability and promotions.' },
        { q: 'Booking an individual room', a: 'Contact support for special arrangements.' },
        { q: 'Trip cancellation and refund', a: 'Refunds depend on fare rules and time left before departure.' }
      ]
    },
    {
      title: 'Payments',
      items: [
        { q: 'Can I pay by debit card?', a: 'Yes, we accept major debit and credit cards.' },
        { q: 'Do I need to make full payment?', a: 'Full payment secures your reservation and guarantees your rate.' }
      ]
    },
    {
      title: 'COVID-19',
      items: [
        { q: 'Are there vaccination requirements for trips?', a: 'Check the destination’s official page for up-to-date requirements.' }
      ]
    }
  ];
}

