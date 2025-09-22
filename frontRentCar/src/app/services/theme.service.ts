import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private darkModeKey = 'darkMode';

  isDarkMode(): boolean {
    return localStorage.getItem(this.darkModeKey) === 'true';
  }

  setDarkMode(isDark: boolean) {
    localStorage.setItem(this.darkModeKey, isDark.toString());
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('ion-palette-dark');
    } else {
      html.classList.remove('ion-palette-dark');
    }
  }

  initTheme() {
    const isDark = this.isDarkMode();
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('ion-palette-dark');
    } else {
      html.classList.remove('ion-palette-dark');
    }
  }
}
