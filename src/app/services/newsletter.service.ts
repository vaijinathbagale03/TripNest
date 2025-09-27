// src/app/services/newsletter.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NewsletterService {
  private emails = new Set<string>();

  subscribe(email: string): Observable<{ success: boolean }> {
    if (email) this.emails.add(email.toLowerCase());
    return of({ success: true });
  }
}
