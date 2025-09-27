// src/app/app.config.ts
import { InjectionToken } from '@angular/core';

// src/app/app.config.server.ts
// src/app/app.config.server.ts
export const SERVER_ENV = {
  PORT: Number(process.env.PORT || 4201),
  NODE_ENV: process.env.NODE_ENV || 'development'
};
