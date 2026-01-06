// src/app/core/models/academic-year.model.ts

export interface AcademicYear {
  _id: string;          // MongoDB ID
  name: string;         // e.g. "2024-2025"
  startDate: string;    // ISO date string
  endDate: string;      // ISO date string
  isActive: boolean;    // currently active year
  isLocked: boolean;    // locked year (no changes allowed)
  createdAt?: string;
  updatedAt?: string;
}
