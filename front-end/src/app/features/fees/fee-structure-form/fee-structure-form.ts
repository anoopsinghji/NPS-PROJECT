import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { FeeStructureService } from '../../../core/services/fee';
import { AcademicYearStateService } from '../../../core/services/academic-year-state';
import { Subscription } from 'rxjs';

@Component({
  standalone: true,
  selector: 'app-fee-structure-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './fee-structure-form.html',
  styleUrls: ['./fee-structure-form.css'],
})
export class FeeStructureFormComponent implements OnInit, OnDestroy {

  fg: any;
  loading = false;
  error = '';
  isEdit = false;
  recordId: string | null = null;

  /** 🔥 Active Academic Year (single source of truth) */
  activeAcademicYear: any = null;

  private yearSub!: Subscription;

  constructor(
    private fb: FormBuilder,
    private feeService: FeeStructureService,
    private academicYearState: AcademicYearStateService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Build form
    this.fg = this.fb.group({
      className: ['', Validators.required],
      totalFee: ['', [Validators.required, Validators.min(1)]],
    });

    // Trigger a fresh fetch from backend (no localStorage)
    this.loading = true;
    this.academicYearState.refreshActiveYear();

    // Subscribe to active academic year
    this.yearSub = this.academicYearState.academicYearObs$
      .subscribe(year => {
        this.activeAcademicYear = year;
        this.loading = false;

        if (!year) {
          this.error = 'Please activate an academic year first';
          return;
        }

        // If editing, load after year is available
        const id = this.route.snapshot.paramMap.get('id');
        if (id && !this.isEdit) {
          this.isEdit = true;
          this.recordId = id;
          this.loadForEdit(id);
        }
      });

    // If not editing, nothing else to do here
  }

  ngOnDestroy(): void {
    this.yearSub?.unsubscribe();
  }

  /** Load only required fields for edit */
  loadForEdit(id: string) {
    this.loading = true;

    this.feeService.getAll().subscribe({
      next: (res: any) => {
        const found = (res?.data ?? []).find((x: any) => x._id === id);

        if (found) {
          this.fg.patchValue({
            className: found.className,
            totalFee: found.totalFee,
          });
        }

        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load fee structure';
        this.loading = false;
      },
    });
  }

  submit() {
    if (!this.activeAcademicYear) {
      this.error = 'No active academic year selected';
      return;
    }

    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return;
    }

    this.loading = true;

    /** 🔥 Academic year ALWAYS from active state */
    const payload = {
      className: this.fg.value.className,
      academicYear: this.activeAcademicYear.name,
      totalFee: this.fg.value.totalFee,
    };

    if (this.isEdit && this.recordId) {
      this.feeService.update(this.recordId, payload).subscribe({
        next: () => this.router.navigate(['/feestructure']),
        error: (err) => {
          this.error = err?.error?.message || 'Update failed';
          this.loading = false;
        },
      });
      return;
    }

    this.feeService.create(payload).subscribe({
      next: () => this.router.navigate(['/feestructure']),
      error: (err) => {
        this.error = err?.error?.message || 'Creation failed';
        this.loading = false;
      },
    });
  }

  goBack() {
    this.router.navigate(['/feestructure']);
  }
}
