export interface Student {
  _id?: string;
  studentCode: string;    // unique id/admission id
  name: string;
  className: string;      // e.g. "LKG", "1", "2"
  section?: string;
  parentName?: string;
  parentPhone?: string;
  admissionDate?: string; // ISO date string
  status?: 'ACTIVE' | 'LEFT';
}
