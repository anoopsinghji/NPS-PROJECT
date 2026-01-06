import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DashboardService {

  constructor(private http: HttpClient) {}

  getSummary() {
    // Backend will automatically use the active academic year
    return this.http.get(`${environment.apiBaseUrl}/dashboard/summary`);
  }
}
