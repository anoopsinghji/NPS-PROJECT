import { Component, OnInit } from '@angular/core';
import { FeeStructureService } from '../../../core/services/fee';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fees-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './fees-list.html',
  styleUrl: './fees-list.css',
})
export class FeeStructureListComponent implements OnInit {

  loading = true;
  error = '';
  records: any[] = [];

  constructor(
    private feeService: FeeStructureService,
    public router: Router
  ) { }

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;

    this.feeService.getAll().subscribe({
      next: (res: any) => {
        this.records = res?.data ?? [];
        this.loading = false;
      },
      error: err => {
        this.error = err?.error?.message || 'Failed to load fee structures';
        this.loading = false;
      }
    });
  }
 getUniqueClassesCount(records: any[] | undefined): number {
    if (!records || records.length === 0) return 0;
    return new Set(records.map(r => r.className)).size;
  }
  calculateTotalFee(): number {
    return this.records.reduce((total, record) => total + (record.totalFee || 0), 0);
  }

   getUniqueAcademicYearsCount(records: any[] = []): number {
    if (!Array.isArray(records) || records.length === 0) return 0;
    const years = new Set<string>();
    for (const r of records) {
      const y = r?.academicYear;
      if (y !== null && y !== undefined && y !== '') years.add(String(y));
    }
    return years.size;
  }

  edit(item: any) {
    this.router.navigate(['/feestructure/edit', item._id]);
  }
}
