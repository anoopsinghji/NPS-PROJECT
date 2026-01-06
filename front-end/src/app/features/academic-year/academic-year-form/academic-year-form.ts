import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
// import { AcademicYearService } from '../../../core/services/academic-year.service';
import { AcademicYearService } from '../../../core/services/academic-year';
@Component({
  standalone: true,
  selector: 'app-academic-year-form',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './academic-year-form.html',
})
export class AcademicYearForm {

  loading = false;
  error = '';
  success = '';

  form = {
    name: '',
    startDate: '',
    endDate: '',
  };

  constructor(
    private academicYearService: AcademicYearService,
    private router: Router
  ) {}

  submit() {
    this.error = '';
    this.success = '';

    if (!this.form.name || !this.form.startDate || !this.form.endDate) {
      this.error = 'All fields are required';
      return;
    }

    this.loading = true;

    this.academicYearService.create(this.form).subscribe({
      next: () => {
        this.success = 'Academic year created successfully';
        this.loading = false;

        // Redirect to list after short delay
        setTimeout(() => {
          this.router.navigate(['/academic-years']);
        }, 800);
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to create academic year';
        this.loading = false;
      },
    });
  }
}
