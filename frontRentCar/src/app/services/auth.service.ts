import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface LoginResponse {
  token: string;
  expiresIn: number;
  userInfo: UserInfo;
}

interface UserInfo {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = "http://localhost:8081/auth";

  constructor(private http: HttpClient) {}

  login(credentials: { email: string; password: string }): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credentials);
  }

  saveToken(token: string, expiresIn?: number): void {
    localStorage.setItem('auth_token', token);
    if (expiresIn) {
      const expiresAt = new Date(Date.now() + expiresIn);
      console.log('curr time:', new Date());
      console.log('Token will expire at:', expiresAt);
      localStorage.setItem('token_expires_at', expiresAt.toISOString());
    }
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  saveUserInfo(userInfo: UserInfo): void {
    localStorage.setItem('user_info', JSON.stringify(userInfo));  
  }
  
  getUserInfo(): UserInfo | null {
    const userInfo = localStorage.getItem('user_info');   
    return userInfo ? JSON.parse(userInfo) : null;
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_info');
    localStorage.removeItem('token_expires_at');
  }

  registerUser(credentials: { name: string; email: string; password: string }) {
    return this.http.post(`${this.apiUrl}/signup`, credentials);
  }
}
