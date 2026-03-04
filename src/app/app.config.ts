import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';

import { routes } from './app.routes';

/**
 * Root application configuration.
 * - provideHttpClient       : enables Angular's HttpClient for API calls
 * - provideRouter           : sets up the routing table
 * - provideAnimationsAsync  : lazy loads animations (required for Material)
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync()
  ]
};
