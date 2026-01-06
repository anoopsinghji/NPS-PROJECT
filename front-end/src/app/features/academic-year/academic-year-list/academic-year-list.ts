import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AcademicYearService } from '../../../core/services/academic-year';
// import { AcademicYearService } from '../../../core/services/academic-year.service';

@Component({
  standalone: true,
  selector: 'app-academic-year-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './academic-year-list.html',
  styleUrls: ['./academic-year-list.css'],
})
export class AcademicYearListComponent implements OnInit {

  loading = true;
  error = '';

  academicYears: any[] = [];

  constructor(private academicYearService: AcademicYearService) {}

  ngOnInit(): void {
    this.loadAcademicYears();
  }

  /* ================= LOAD ================= */

  loadAcademicYears() {
    this.loading = true;

    this.academicYearService.getAll().subscribe({
      next: (res) => {
        this.academicYears = res.data || [];
        this.loading = false;
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to load academic years';
        this.loading = false;
      },
    });
  }

  /* ================= ACTIONS ================= */

  activateYear(id: string) {
    if (!confirm('Activate this academic year?')) return;

    this.academicYearService.activate(id).subscribe({
      next: () => this.loadAcademicYears(),
      error: (err) =>
        alert(err?.error?.message || 'Failed to activate academic year'),
    });
  }

  lockYear(id: string) {
    if (!confirm('Lock this academic year? This cannot be undone.')) return;

    this.academicYearService.lock(id).subscribe({
      next: () => this.loadAcademicYears(),
      error: (err) =>
        alert(err?.error?.message || 'Failed to lock academic year'),
    });
  }
}
