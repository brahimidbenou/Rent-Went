import { Component, OnInit } from '@angular/core';
import { Booking } from '../booking/booking.component';
import { BookingService } from '../services/booking.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-bookings',
  templateUrl: './bookings.page.html',
  styleUrls: ['./bookings.page.scss'],
  standalone: false
})
export class BookingsPage implements OnInit {
  public myBookings!: Booking[];
  public page: number = 0;
  public size: number = 10;
  public totalElements: number = 0;
  public loadingMore: boolean = false;
  public headerScrolled: boolean = false;
  
  constructor(private bookingService: BookingService, private authService: AuthService) { }

  ngOnInit() {
    this.getBookings();
  }

  getBookings(page: number = 0) {
    return this.bookingService.getBookings(this.authService.getUserInfo()?.id!, page, this.size).subscribe({
      next: (res) => {
        console.log(res);
        this.myBookings = res.content;
        this.page = res.number;
        this.totalElements = res.totalElements;
      },
      error: (err) => {
        console.error(err);
      }
    });
  } 

  refreshBookings() {
    this.getBookings();
  }

  onScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.headerScrolled = scrollTop > 0;
  }

  async loadMoreBookings(event: any) { 
    if (this.myBookings.length >= this.totalElements) {
      event.target.disabled = true;
      event.target.complete();
      return;
    }
    this.loadingMore = true;
    this.page++;
    setTimeout(() => { 
      this.bookingService.getBookings(this.authService.getUserInfo()?.id!, this.page, this.size).subscribe({
        next: (res) => { 
          this.myBookings = this.myBookings.concat(res.content);
          this.page = res.number;
          this.totalElements = res.totalElements;
          this.loadingMore = false;
          if (this.myBookings.length >= this.totalElements) { 
            event.target.disabled = true;
          }
          event.target.complete();
        },
        error: (err) => {
          this.loadingMore = false;
          event.target.complete();
          console.error('Error loading more bookings:', err);
        }
      })
    }, 500);
  }
}
