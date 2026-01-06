import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Student } from '../models/student';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private base = `${environment.apiBaseUrl}/students`;

  constructor(private http: HttpClient) {}

  // ===============================
  // CREATE student
  // ===============================
  create(student: Student): Observable<any> {
    return this.http.post(this.base, student);
  }

  // ===============================
  // UPDATE student by studentCode
  // ===============================
  updateByCode(studentCode: string, payload: any) {
    return this.http.put(`${this.base}/${studentCode}`, payload);
  }

  // ❌ (OPTIONAL) remove if not used
  update(id: string, student: Partial<Student>) {
    return this.http.put(`${this.base}/${id}`, student);
  }

  delete(id: string) {
    return this.http.delete(`${this.base}/${id}`);
  }

  // ===============================
  // GET student by studentCode
  // ===============================
  getByCode(code: string) {
    return this.http.get(`${this.base}/code/${code}`);
  }

  // ===============================
  // LIST students
  // ===============================
  list(query = '') {
    const q = query ? `?${query}` : '';
    return this.http.get(`${this.base}${q}`);
  }

  // ===============================
  // ✅ GET fee summary (NO academicYear)
  // Backend auto-selects active academic year
  // ===============================
  getFeeSummary(studentCode: string) {
    return this.http.get(
      `${this.base}/${studentCode}/fees-summary`
    );
  }
}
