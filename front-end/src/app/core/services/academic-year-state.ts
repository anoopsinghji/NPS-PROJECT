import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface AcademicYear {
  _id: string;
  name: string;
  isActive: boolean;
}

@Injectable({ providedIn: 'root' })
export class AcademicYearStateService {
  private activeYear$ = new BehaviorSubject<AcademicYear | null>(null);

  // Keep the same public observable name used across the app
  public academicYearObs$: Observable<AcademicYear | null> = this.activeYear$.asObservable();

  constructor(private http: HttpClient) {}

  // Always fetch from backend; do NOT use localStorage
  refreshActiveYear(): void {
    this.http.get<AcademicYear>('/api/academic-years/active').subscribe({
      next: (year) => this.activeYear$.next(year || null),
      error: () => this.activeYear$.next(null),
    });
  }

  // Activate a year on the server, then refresh
  activateYear(yearId: string): Observable<any> {
    return this.http
      .patch(`/api/academic-years/${yearId}/activate`, {})
      .pipe(tap(() => this.refreshActiveYear()));
  }

  // Synchronous access if needed
  get current(): AcademicYear | null {
    return this.activeYear$.value;
  }
}
