import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';

import { StudentService } from '../../../core/services/student';
import { PaymentService } from '../../../core/services/payment';
import { AcademicYearStateService } from '../../../core/services/academic-year-state';
import { PaymentModalComponent } from '../../payments/payment-modal/payment-modal';

@Component({
  standalone: true,
  selector: 'app-student-detail',
  imports: [CommonModule, RouterModule, PaymentModalComponent],
  templateUrl: './student-detail.html',
  styleUrls: ['./student-detail.css'],
})
export class StudentDetailComponent implements OnInit, OnDestroy {

  loading = true;
  error = '';

  student: any = null;
  summary: any = null;
  payments: any[] = [];

  /** 🔥 comes from AcademicYearStateService */
  academicYear!: string;

  showPaymentModal = false;

  private subs = new Subscription();

  constructor(
    private route: ActivatedRoute,
    private studentService: StudentService,
    private paymentService: PaymentService,
    private academicYearState: AcademicYearStateService
  ) {}

  ngOnInit(): void {
    const studentCode =
      this.route.snapshot.paramMap.get('studentCode') ||
      this.route.snapshot.paramMap.get('id');

    if (!studentCode) {
      this.error = 'Student code missing';
      this.loading = false;
      return;
    }

    // Ensure we always have the latest active year from backend
    this.academicYearState.refreshActiveYear();

    /* 🔥 Listen to academic year changes */
    this.subs.add(
      this.academicYearState.academicYearObs$.subscribe(year => {
        if (!year) return;

        this.academicYear = year.name;

        if (this.student?.studentCode) {
          this.loadSummaryAndPayments(this.student.studentCode);
        }
      })
    );

    this.loadStudent(studentCode);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  /* ===================== STUDENT ===================== */

  private loadStudent(studentCode: string) {
    this.loading = true;

    this.studentService.getByCode(studentCode).subscribe({
      next: (res: any) => {
        this.student = res?.student ?? res?.data?.student ?? res;

        if (!this.student?.studentCode) {
          this.error = 'Invalid student data';
          this.loading = false;
          return;
        }

        // Fee load happens after academic year is available
        if (this.academicYear) {
          this.loadSummaryAndPayments(this.student.studentCode);
        }
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to load student';
        this.loading = false;
      },
    });
  }

  /* ===================== FEES ===================== */

  private loadSummaryAndPayments(studentCode: string) {
    if (!this.academicYear) return;

    this.loading = true;

    this.paymentService
      .getFeeSummary(studentCode) // removed academicYear param
      .subscribe({
        next: (res: any) => {
          this.summary = res?.summary ?? null;
          this.payments = res?.payments ?? [];
          this.loading = false;
        },
        error: (err) => {
          this.error = err?.error?.message || 'Failed to load fee summary';
          this.loading = false;
        },
      });
  }

  /* ===================== MODAL ===================== */

  openPaymentModal() {
    this.showPaymentModal = true;
  }

  closePaymentModal() {
    this.showPaymentModal = false;

    if (this.student?.studentCode) {
      this.loadSummaryAndPayments(this.student.studentCode);
    }
  }

  /* ===================== DOWNLOADS ===================== */

  downloadReceipt(payment: any) {
    const paymentId = payment?._id;

    if (!paymentId) return;

    this.paymentService.downloadReceipt(paymentId).subscribe({
      next: (blob: Blob) =>
        this.downloadBlob(
          blob,
          `receipt_${payment.receiptNumber || paymentId}.pdf`
        ),
      error: (err) => console.error('Receipt download failed', err),
    });
  }

  downloadReport() {
    if (!this.student?.studentCode || !this.academicYear) return;

    this.paymentService
      .downloadReport(this.student.studentCode) // removed academicYear param
      .subscribe({
        next: (blob: Blob) =>
          this.downloadBlob(
            blob,
            `payment_report_${this.student.studentCode}_${this.academicYear}.pdf`
          ),
        error: (err) => console.error('Report download failed', err),
      });
  }

  private downloadBlob(blob: Blob, filename: string) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  /* ===================== UI HELPERS ===================== */

  getPaymentModeClass(mode: string): string {
    const base = 'px-3 py-1 rounded-full text-sm font-medium';

    switch (mode?.toLowerCase()) {
      case 'cash':
        return `${base} bg-green-100 text-green-800`;
      case 'online':
        return `${base} bg-blue-100 text-blue-800`;
      case 'upi':
        return `${base} bg-purple-100 text-purple-800`;
      case 'cheque':
        return `${base} bg-amber-100 text-amber-800`;
      default:
        return `${base} bg-gray-100 text-gray-800`;
    }
  }
}
