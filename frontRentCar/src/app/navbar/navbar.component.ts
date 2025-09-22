import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
  standalone: false
})
export class NavbarComponent implements OnInit {
  public userId: number = this.authService.getUserInfo()?.id!;

  constructor(private authService: AuthService, public router: Router) {}

  ngOnInit() {}

  isActive(path: string): boolean {
    if (path.includes(':userId')) {
      return this.router.url.startsWith(`/bookings/${this.userId}`);
    }
    return this.router.url === path;
  }
}
