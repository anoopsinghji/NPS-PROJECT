// src/app/features/students/student-form/student-form.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { StudentService } from '../../../core/services/student';
import { AcademicYearStateService } from '../../../core/services/academic-year-state';

@Component({
  standalone: true,
  selector: 'app-student-form',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './student-form.html',
  styleUrls: ['./student-form.css']
})
export class StudentFormComponent implements OnInit {

  fg: any;
  loading = false;
  error = '';
  isEdit = false;

  currentStudentCode: string | null = null;
  activeAcademicYear!: string; // ✅ REQUIRED

  constructor(
    private fb: FormBuilder,
    private studentService: StudentService,
    private academicYearState: AcademicYearStateService,
    public router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {

    // ✅ GET ACTIVE ACADEMIC YEAR
    const activeYear = this.academicYearState.current;
    if (!activeYear) {
      this.error = 'No active academic year selected';
      return;
    }
    this.activeAcademicYear = activeYear.name;

    this.fg = this.fb.group({
      studentCode: ['', Validators.required],
      name: ['', Validators.required],
      className: ['', Validators.required],
      section: [''],
      parentName: [''],
      parentPhone: [''],
      status: ['ACTIVE']
    });

    const studentCode = this.route.snapshot.paramMap.get('studentCode');

    if (studentCode) {
      this.isEdit = true;
      this.currentStudentCode = studentCode;
      this.loadStudentByCode(studentCode);
    }
  }

  /* ================= LOAD STUDENT ================= */

  loadStudentByCode(code: string) {
    this.loading = true;

    this.studentService.getByCode(code).subscribe({
      next: (res: any) => {
        const s = res?.student ?? res?.data?.student;

        if (s) {
          this.fg.patchValue({
            studentCode: s.studentCode,
            name: s.name,
            className: s.className,
            section: s.section,
            parentName: s.parentName,
            parentPhone: s.parentPhone,
            status: s.status ?? 'ACTIVE'
          });
        }

        this.loading = false;
      },
      error: err => {
        this.error = err?.error?.message || 'Failed to load student';
        this.loading = false;
      }
    });
  }

  /* ================= SUBMIT ================= */

  submit() {
    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';

    // ✅ ATTACH ACTIVE ACADEMIC YEAR
    const payload = {
      ...this.fg.value,
      academicYear: this.activeAcademicYear
    };

    // -------- UPDATE --------
    if (this.isEdit && this.currentStudentCode) {
      this.studentService.updateByCode(this.currentStudentCode, payload).subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/students']);
        },
        error: err => {
          this.loading = false;
          this.error = err?.error?.message || 'Update failed';
        }
      });
      return;
    }

    // -------- CREATE --------
    this.studentService.create(payload).subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/students']);
      },
      error: err => {
        this.loading = false;
        this.error = err?.error?.message || 'Create failed';
      }
    });
  }
}
