import { Component, OnInit } from '@angular/core';
import { DashboardService } from '../../../core/services/dashboard';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AcademicYearSelectorComponent } from '../../../shared/components/academic-year-selector/academic-year-selector/academic-year-selector';
import { AcademicYearStateService } from '../../../core/services/academic-year-state';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  imports: [CommonModule, RouterLink, AcademicYearSelectorComponent],
})
export class DashboardComponent implements OnInit {
  currentDate = new Date();
  loading = true;
  error = '';
  summary: any = null;

  constructor(
    private dashboard: DashboardService,
    private academicYearState: AcademicYearStateService
  ) {}

  ngOnInit() {
    // Subscribe to academic year changes
    this.academicYearState.academicYearObs$.subscribe((year) => {
      if (year) {
        this.loadDashboardData();
      }
    });
    
    // Load initial data
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.loading = true;
    this.error = '';
    
    // Backend will automatically use the active academic year
    this.dashboard.getSummary().subscribe({
      next: (res: any) => {
        console.log('dashboard response', res);
        this.summary = res?.data ?? null;
        this.loading = false;
      },
      error: (err) => {
        console.error('dashboard error', err);
        this.error = err?.error?.message || 'Failed to load dashboard';
        this.loading = false;
      },
    });
  }
}
