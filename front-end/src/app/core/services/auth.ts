// src/app/core/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginResponse {
  success?: boolean;
  message?: string;
  token?: string;
  user?: { id?: string; username?: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'fee_token';
  // Expose login state as observable so components/guards can subscribe
  private _isLoggedIn$ = new BehaviorSubject<boolean>(!!this.getToken());
  public isLoggedIn$ = this._isLoggedIn$.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Call backend login endpoint, store token on success
   * returns the raw response observable so caller can handle UI
   */
  login(username: string, password: string): Observable<LoginResponse> {
  const url = `${environment.apiBaseUrl}/auth/login`;
  return this.http.post<LoginResponse>(url, { username, password }).pipe(
    tap(res => {
      if (res?.token) this.setToken(res.token);
    })
  );
}


  /**
   * Save token in localStorage and update login observable
   */
  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
    this._isLoggedIn$.next(true);
  }

  /**
   * Get raw token string (or null)
   */
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  /**
   * Remove token and update state
   */
  logout() {
    localStorage.removeItem(this.tokenKey);
    this._isLoggedIn$.next(false);
  }
}
