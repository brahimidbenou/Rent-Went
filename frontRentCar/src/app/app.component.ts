import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  private logoutTimer: any;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.startAutoLogoutTimer();
  }

  startAutoLogoutTimer() {
    this.clearAutoLogoutTimer();
    this.logoutTimer = setInterval(() => {
      const expiresAt = localStorage.getItem('token_expires_at');
      console.log('true or false: ', new Date() > new Date(expiresAt || ''));
      if (expiresAt && new Date() > new Date(expiresAt)) {
        this.authService.logout();
        this.router.navigate(['/login']);
        this.clearAutoLogoutTimer();
      }
    }, 1000);
  }

  clearAutoLogoutTimer() {
    if (this.logoutTimer) {
      clearInterval(this.logoutTimer);
      this.logoutTimer = null;
    }
  }
}
