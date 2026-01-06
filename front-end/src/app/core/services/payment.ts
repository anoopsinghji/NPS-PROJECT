import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PaymentService {

  private base = `${environment.apiBaseUrl}/payments`;

  constructor(private http: HttpClient) {}

  // ===============================
  // CREATE PAYMENT
  // POST /api/payments/:studentCode
  // Backend automatically uses active academic year
  // ===============================
  create(studentCode: string, payload: any) {
    // Remove academicYear from payload - backend handles it
    const { academicYear, ...cleanPayload } = payload;
    return this.http.post(`${this.base}/${studentCode}`, cleanPayload);
  }

  // ===============================
  // GET FEE SUMMARY + PAYMENTS
  // GET /api/payments/:studentCode/summary
  // Backend automatically uses active academic year
  // ===============================
  getFeeSummary(studentCode: string) {
    return this.http.get(`${this.base}/${studentCode}/summary`);
  }

  // ===============================
  // DOWNLOAD SINGLE RECEIPT (PDF)
  // GET /api/payments/receipt/:receiptNumber
  // ===============================
  downloadReceipt(receiptNumber: string) {
    return this.http.get(
      `${this.base}/receipt/${receiptNumber}`,
      { responseType: 'blob' }
    );
  }

  // ===============================
  // DOWNLOAD FULL REPORT (CSV)
  // GET /api/payments/:studentCode/report
  // Backend automatically uses active academic year
  // ===============================
  downloadReport(studentCode: string) {
    return this.http.get(
      `${this.base}/${studentCode}/report`,
      { responseType: 'blob' }
    );
  }
}
