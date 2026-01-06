import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AcademicYearService } from '../../../../core/services/academic-year';
import { AcademicYearStateService } from '../../../../core/services/academic-year-state';

@Component({
  selector: 'app-academic-year-selector',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './academic-year-selector.html',
})
export class AcademicYearSelectorComponent implements OnInit {

  years: any[] = [];
  selectedYearId: string | null = null;
  loading = true;

  constructor(
    private academicYearService: AcademicYearService,
    private academicYearState: AcademicYearStateService
  ) {}

  ngOnInit(): void {
    this.loadYears();
  }

  private loadYears(): void {
    this.academicYearService.getAll().subscribe({
      next: (res: any) => {
        this.years = res?.data ?? [];

        // 🔥 pick active year (DB truth)
        const activeYear = this.years.find(y => y.isActive);
        this.selectedYearId = activeYear?._id ?? null;

        // 🔥 sync state from backend
        this.academicYearState.refreshActiveYear();

        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to load academic years', err);
        this.loading = false;
      }
    });
  }

  /** 🔥 Activate academic year via backend */
  onYearChange(): void {
    if (!this.selectedYearId) return;

    this.loading = true;

    this.academicYearService.activate(this.selectedYearId).subscribe({
      next: () => {
        // 🔥 refresh global active academic year
        this.academicYearState.refreshActiveYear();

        // update local list UI
        this.years.forEach(y => {
          y.isActive = y._id === this.selectedYearId;
        });

        this.loading = false;
      },
      error: (err) => {
        console.error('Failed to activate academic year', err);
        this.loading = false;
      }
    });
  }
}
