// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { MatInputModule } from "@angular/material/input";
import { FormsModule } from '@angular/forms';   // ✅ import FormsModule
// import { HomeComponent } from './pages/home/home.component';
// import { OfferComponent } from './pages/offer/offer.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    HeaderComponent, 
    // HomeComponent,
    FooterComponent,
    
    // OfferComponent,  
    MatInputModule,
    FormsModule        // ✅ add FormsModule here
  ],
  template: ` 
  <app-header />
    <main>
   <router-outlet></router-outlet>
    </main>
  <app-footer />
  `,

  

  // templateUrl: './app.component.html',
  // styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'TripNext';
  // searchQuery: any;

  // onSearch() {
  //   console.log("Searching for:", this.searchQuery);
  // }

  // onSubmit() {
  //   alert("Form submitted!");
  // }

  // onNav(arg0: string) {
  //   console.log("Navigating to:", arg0);
  // }
}
