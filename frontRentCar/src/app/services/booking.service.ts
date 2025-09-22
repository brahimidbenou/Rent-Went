import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Booking } from '../booking/booking.component';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = "http://localhost:8081/bookings";

  constructor(private http: HttpClient, private authService: AuthService) { }

  createBooking(booking: Booking) {
    return this.http.post<Booking>(`${this.apiUrl}`, booking, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      }
    });
  }

  getBookings(userId: number, page: number = 0, size: number = 10) {
    return this.http.get<any>(`${this.apiUrl}/page/${userId}?page=${page}&size=${size}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    });
  }

  deleteBooking(bookingId: number) {
    return this.http.delete(`${this.apiUrl}/${bookingId}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    });
  }
}
