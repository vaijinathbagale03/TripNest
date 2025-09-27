// src/main.server.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { provideServerRendering } from '@angular/platform-server';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { appRoutes } from './app/app.routes';
import { APP_CONFIG_VALUE, APP_CONFIG } from './app/app.config';

export default function bootstrap() {
  return bootstrapApplication(AppComponent, {
    providers: [
      provideServerRendering(),
      provideHttpClient(),
      provideRouter(appRoutes),
      { provide: APP_CONFIG, useValue: APP_CONFIG_VALUE }
    ]
  });
}
