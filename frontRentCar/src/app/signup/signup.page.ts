import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service'; // Ensure this path is correct

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: false
})
export class SignupPage implements OnInit {
  name = '';
  email = '';
  password = '';
  confirmPassword = '';
  signupError = '';
  passwordMismatch = false;
  showPassword = false;
  showConfirmPassword = false;

  constructor(private userAuth: AuthService, private router: Router) { }

  ngOnInit() {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onSignup() {
    this.signupError = '';
    this.passwordMismatch = false;
    if (this.password !== this.confirmPassword) {
      this.passwordMismatch = true;
      return;
    }
    const user = { name: this.name, email: this.email, password: this.password };
    this.userAuth.registerUser(user).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.signupError = err?.error?.message || 'Signup failed. Try again.';
      }
    });
  }
}
