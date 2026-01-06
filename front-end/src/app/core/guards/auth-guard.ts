// src/app/core/guards/auth.guard.ts
import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = async (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  // If you prefer synchronous token check, use auth.getToken()
  const token = auth.getToken();
  if (!token) {
    router.navigate(['/login']);
    return false;
  }

  // Optionally you can check isLoggedIn$ observable if you rely on it
  // const loggedIn = await firstValueFrom(auth.isLoggedIn$);
  // if (!loggedIn) { router.navigate(['/login']); return false; }

  return true;
};
