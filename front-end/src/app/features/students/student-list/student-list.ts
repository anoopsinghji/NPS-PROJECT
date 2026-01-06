import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../../core/models/student';
import { StudentService } from '../../../core/services/student';


@Component({
  standalone: true,
  selector: 'app-student-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  loading = false;
  error = '';
  searchCode = '';
  page = 1;
  limit = 20;

  constructor(private studentService: StudentService, private router: Router) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    const q = `page=${this.page}&limit=${this.limit}`;
    this.studentService.list(q).subscribe({
      next: (res: any) => {
        // expecting { success: true, students: [...] } or array depending on backend
        this.students = res?.students ?? res?.data ?? res ?? [];
        this.loading = false;
      },
      error: err => {
        this.error = err?.error?.message || 'Failed to load students';
        this.loading = false;
      }
    });
  }

  searchByCode() {
    if (!this.searchCode) { this.load(); return; }
    this.loading = true;
    this.studentService.getByCode(this.searchCode).subscribe({
      next: (res: any) => {
        this.students = res?.student ? [res.student] : (res?.students ?? []);
        this.loading = false;
      },
      error: err => {
        this.error = err?.error?.message || 'Student not found';
        this.students = [];
        this.loading = false;
      }
    });
  }

  goToAdd() {
    this.router.navigate(['/students/add']);
  }
  
  goToEdit(studentCode: string) {
    this.router.navigate([`/students/edit/${studentCode}`]);
  }

  viewSummary(code: string) {
    this.router.navigate([`/students/${code}/summary`]); // create route later
  }
}
