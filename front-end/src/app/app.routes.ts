import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [

  /* ===================== PUBLIC ===================== */
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login')
        .then(m => m.LoginComponent),
  },

  /* ===================== DASHBOARD ===================== */
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard/dashboard')
        .then(m => m.DashboardComponent),
    canActivate: [authGuard],
  },

  /* ===================== STUDENTS ===================== */
  {
    path: 'students',
    loadComponent: () =>
      import('./features/students/student-list/student-list')
        .then(m => m.StudentListComponent),
    canActivate: [authGuard],
  },
  {
    path: 'students/add',
    loadComponent: () =>
      import('./features/students/student-form/student-form')
        .then(m => m.StudentFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'students/edit/:studentCode',
    loadComponent: () =>
      import('./features/students/student-form/student-form')
        .then(m => m.StudentFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'students/:studentCode/summary',
    loadComponent: () =>
      import('./features/students/student-detail/student-detail')
        .then(m => m.StudentDetailComponent),
    canActivate: [authGuard],
  },

  /* ===================== FEE STRUCTURE ===================== */
  {
    path: 'feestructure',
    loadComponent: () =>
      import('./features/fees/fees-list/fees-list')
        .then(m => m.FeeStructureListComponent),
    canActivate: [authGuard],
  },
  {
    path: 'feestructure/add',
    loadComponent: () =>
      import('./features/fees/fee-structure-form/fee-structure-form')
        .then(m => m.FeeStructureFormComponent),
    canActivate: [authGuard],
  },
  {
    path: 'feestructure/edit/:id',
    loadComponent: () =>
      import('./features/fees/fee-structure-form/fee-structure-form')
        .then(m => m.FeeStructureFormComponent),
    canActivate: [authGuard],
  },

  /* ===================== ACADEMIC YEARS (ADMIN) ===================== */
  {
    path: 'academic-years',
    loadComponent: () =>
      import('./features/academic-year/academic-year-list/academic-year-list')
        .then(m => m.AcademicYearListComponent),
    canActivate: [authGuard],
  },
  {
    path: 'academic-years/new',
    loadComponent: () =>
      import('./features/academic-year/academic-year-form/academic-year-form')
        .then(m => m.AcademicYearForm),
    canActivate: [authGuard],
  },

  /* ===================== DEFAULT & FALLBACK ===================== */
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' },
];
