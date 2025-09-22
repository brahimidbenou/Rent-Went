import { Component, OnInit, OnDestroy } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-account',
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.scss'],
  standalone: false
})
export class AccountComponent implements OnInit, OnDestroy {
  dropdownOpen = false;

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit() {
    document.addEventListener('click', this.handleClickOutside, true);
  }

  ngOnDestroy() {
    document.removeEventListener('click', this.handleClickOutside, true);
  }

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  onModifyAccount() {
    this.router.navigate(['/edit-account']);
  }

  onLogout() {
    this.authService.logout();
    this.dropdownOpen = false; 
    this.router.navigate(['/login']);
  }

  handleClickOutside = (event: MouseEvent) => {
    const dropdown = document.querySelector('.account-dropdown-wrapper');
    if (dropdown && !dropdown.contains(event.target as Node)) {
      this.dropdownOpen = false;
    }
  }

  get userName(): string {
    const userInfo = this.authService.getUserInfo();
    return userInfo ? userInfo.name : 'User';
  }
}
