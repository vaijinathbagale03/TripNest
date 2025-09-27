import { Component } from '@angular/core';
import { FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  emailControl = new FormControl('', [Validators.required, Validators.email]);

  subscribe() {
    if (this.emailControl.valid) {
      console.log('Subscribed with:', this.emailControl.value);
      alert('✅ Thank you for subscribing!');
      this.emailControl.reset();
    } else {
      alert('⚠️ Please enter a valid email address.');
    }
  }
}
