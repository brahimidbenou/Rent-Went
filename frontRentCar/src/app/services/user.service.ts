import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';

export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = "http://localhost:8081/users";

  constructor(private http: HttpClient, private authService: AuthService) { }

  updateUser(user: User) {
    return this.http.put<User>(`${this.apiUrl}/update/${this.authService.getUserInfo()?.id!}`, user, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      }
    });
  }

  deleteUser() {
    return this.http.delete(`${this.apiUrl}/delete/${this.authService.getUserInfo()?.id!}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      }
    });
  }

  authUser() {
    return this.http.get<User>(`${this.apiUrl}/me`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      }
    });
  }
}
