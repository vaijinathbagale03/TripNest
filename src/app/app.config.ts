// src/app/app.config.ts
import { InjectionToken } from '@angular/core';

export interface AppConfig {
  appName: string;
  apiBaseUrl: string;
  currency: string;
  theme: {
    primary: string;
    accent: string;
    bg: string;
  };
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');

export const APP_CONFIG_VALUE: AppConfig = {
  appName: 'TripNext',
  apiBaseUrl: '/api',
  currency: 'EUR',
  theme: {
    primary: '#0F2F22',
    accent: '#FF8A2F',
    bg: '#F5EFE6'
  }
};
