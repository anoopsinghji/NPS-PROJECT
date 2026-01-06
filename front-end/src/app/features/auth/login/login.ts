// src/app/features/auth/login.ts
import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})

export class LoginComponent {
  fg;
  loading = false;
  errorMessage = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.fg = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  submit() {
  if (this.fg.invalid) {
    console.log('Login form invalid', this.fg.value);
    return;
  }
  this.loading = true;
  this.errorMessage = '';
  const { username, password } = this.fg.value;
  console.log('Login clicked', { username, password: password ? '***' : '' });

  // ensure auth.login is called
  const obs$ = this.auth.login(username!, password!);
  if (!obs$) {
    console.error('AuthService.login returned null/undefined');
    this.loading = false;
    this.errorMessage = 'Internal error: login service not available';
    return;
  }

  obs$.subscribe({
    next: (res) => {
      console.log('Login response', res);
      this.loading = false;
      if (res?.token) {
        // token saved in AuthService via tap
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = res?.message || 'Login did not return token';
      }
    },
    error: (err) => {
      console.error('Login request error', err);
      this.loading = false;
      // try to show server error message if present
      this.errorMessage = err?.error?.message || err?.message || 'Login failed';
    },
    complete: () => {
      console.log('Login observable complete');
    }
  });
}
}
