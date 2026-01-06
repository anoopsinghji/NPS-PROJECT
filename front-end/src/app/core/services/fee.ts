import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FeeStructureService {

  private baseUrl = `${environment.apiBaseUrl}/fees`;

  constructor(private http: HttpClient) {}

  // Create Fee Structure (academicYear handled by backend)
  create(payload: any) {
    // Remove academicYear from payload - backend handles it
    const { academicYear, ...cleanPayload } = payload;
    return this.http.post(`${this.baseUrl}`, cleanPayload);
  }

  // Get all fee structures (for active year only)
  getAll() {
    return this.http.get(`${this.baseUrl}/all`);
  }

  // Get fee for specific class (active year automatically applied)
  getForClass(className: string) {
    return this.http.get(`${this.baseUrl}?className=${className}`);
  }

  // Update fee structure
  update(id: string, payload: any) {
    // Remove academicYear from payload - backend handles it
    const { academicYear, ...cleanPayload } = payload;
    return this.http.put(`${this.baseUrl}/${id}`, cleanPayload);
  }
}
