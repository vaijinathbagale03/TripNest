// home.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Offer {
  id: number;
  title: string;
  location: string;
  images: string[];
  priceFrom: number;
  currency?: string;
}

interface Category {
  label: string;
  icon: string; // Font Awesome class
  active?: boolean;
}

interface BestOffer {
  category: string;
  title: string;
  price: number;
  currency: string;
  image: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {
  searchForm: FormGroup;

  // Featured offers
  featured: Offer[] = [
    {
      id: 1,
      title: 'Sunny Spain Escape',
      location: 'Barcelona, Spain',
      images: ['https://picsum.photos/400/200?random=1'],
      priceFrom: 250,
      currency: 'EUR',
    },
    {
      id: 2,
      title: 'Romantic Paris Getaway',
      location: 'Paris, France',
      images: ['https://picsum.photos/400/200?random=2'],
      priceFrom: 300,
      currency: 'EUR',
    },
    {
      id: 3,
      title: 'Adventure in the Alps',
      location: 'Swiss Alps, Switzerland',
      images: ['https://picsum.photos/400/200?random=3'],
      priceFrom: 450,
      currency: 'EUR',
    },
  ];

  // Travel categories
  categories: Category[] = [
    { label: 'Beach getaway', icon: 'fa-solid fa-umbrella-beach' },
    { label: 'Adventure time', icon: 'fa-solid fa-campground' },
    { label: 'Exotic trips', icon: 'fa-solid fa-person-swimming' },
    { label: 'Cruises', icon: 'fa-solid fa-ship' },
    { label: 'Last minute', icon: 'fa-solid fa-rocket', active: true },
    { label: 'Mountains', icon: 'fa-solid fa-mountain' },
  ];

  // Promo section
  promo = {
    title: 'Visit Azores',
    nights: 10,
    price: 80,
    currency: '$',
    images: [
      'https://picsum.photos/200/200?random=11',
      'https://picsum.photos/200/200?random=12',
      'https://picsum.photos/200/200?random=13',
    ],
    hot: true,
  };

  // Best offers section
  bestOffers: BestOffer[] = [
    {
      category: 'MOUNTAINS',
      title: 'Dolomites',
      price: 400,
      currency: '€',
      image: 'https://picsum.photos/400/300?random=21',
    },
    {
      category: 'BEACH',
      title: 'Canary Islands',
      price: 750,
      currency: '€',
      image: 'https://picsum.photos/400/300?random=22',
    },
    {
      category: 'RELAX',
      title: 'Azores',
      price: 680,
      currency: '€',
      image: 'https://picsum.photos/400/300?random=23',
    },
  ];

  constructor(private fb: FormBuilder, private router: Router) {
    this.searchForm = this.fb.group({
      location: [''],
      dateFrom: [''],
      dateTo: [''],
      guests: [1],
    });
  }

  ngOnInit(): void {}

  // 🔎 Search methods
  onSubmit(): void {
    if (this.searchForm.valid) {
      console.log('Form Submitted:', this.searchForm.value);
    }
  }

  search(): void {
    console.log('Searching with:', this.searchForm.value);
    this.router.navigate(['/offers'], {
      queryParams: this.searchForm.value,
    });
  }

  // Navigate to single offer
  goToOffer(id: number): void {
    this.router.navigate(['/offer', id]);
  }

  // Promo explore
  explore() {
    console.log('Explore clicked for', this.promo.title);
  }
}
