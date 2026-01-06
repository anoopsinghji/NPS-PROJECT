import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PaymentService } from '../../../core/services/payment';

@Component({
  selector: 'app-payment-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './payment-modal.html',
  styleUrls: ['./payment-modal.css']
})
export class PaymentModalComponent implements OnInit {

  @Input() studentCode!: string;
  @Input() academicYear!: string;

  // ❌ NOT Input anymore — these are Output events
  @Output() close = new EventEmitter<void>();
  @Output() success = new EventEmitter<void>();

  fg!: FormGroup;
  loading = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.fg = this.fb.group({
      amountPaid: ['', [Validators.required, Validators.min(1)]],
      mode: ['Cash', Validators.required],
      paymentDate: ['', Validators.required],
      remarks: ['']
    });
  }

  submit() {
    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error = '';

    const payload = {
      academicYear: this.academicYear,
      amountPaid: this.fg.value.amountPaid,
      mode: this.fg.value.mode,
      remarks: this.fg.value.remarks,
      paymentDate: this.fg.value.paymentDate
    };

    this.paymentService.create(this.studentCode, payload).subscribe({
      next: () => {
        this.loading = false;
        this.success.emit();   // 🔥 Correct event
        this.close.emit();     // 🔥 Close modal
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Payment failed';
      }
    });
  }
}
