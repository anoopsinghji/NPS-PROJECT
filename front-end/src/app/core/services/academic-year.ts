// src/app/core/services/academic-year.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { AcademicYear } from '../models/academic-year.model';

@Injectable({
  providedIn: 'root',
})
export class AcademicYearService {
  private baseUrl = `${environment.apiBaseUrl}/academic-years`;

  constructor(private http: HttpClient) {}

  // 🔹 Get all academic years
  getAll(): Observable<{ success: boolean; data: AcademicYear[] }> {
    return this.http.get<{ success: boolean; data: AcademicYear[] }>(
      this.baseUrl
    );
  }

  // 🔹 Get active academic year
  getActive(): Observable<{ success: boolean; data: AcademicYear }> {
    return this.http.get<{ success: boolean; data: AcademicYear }>(
      `${this.baseUrl}/active`
    );
  }

  // 🔹 Create academic year (Principal)
  create(payload: {
    name: string;
    startDate: string;
    endDate: string;
  }): Observable<any> {
    return this.http.post(this.baseUrl, payload);
  }

  // 🔹 Activate academic year
  activate(id: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/activate`, {});
  }

  // 🔹 Lock academic year
  lock(id: string): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}/lock`, {});
  }
}
