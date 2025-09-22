import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  email = '';
  password = '';
  errorMsg = '';
  passwordOrEmailError = false;
  showPassword = false;

  constructor(private authService: AuthService, private router: Router) { }
  
  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onLogin() {
    const credentials = { email: this.email, password: this.password };
    
    this.authService.login(credentials).subscribe({
      next: (res) => {
        this.authService.saveToken(res.token, res.expiresIn);
        this.authService.saveUserInfo(res.userInfo);
        this.router.navigate(['/loading']); 
      },
      error: (err) => {
        this.passwordOrEmailError = true;
        this.errorMsg = 'Login failed. Check your credentials.';
        console.error(err);
      }
    });
  }

}
