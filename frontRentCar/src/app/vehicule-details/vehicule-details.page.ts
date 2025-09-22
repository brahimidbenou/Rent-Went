import { Component, OnInit } from '@angular/core';
import { Vehicule } from '../vehicule/vehicule.component';
import { VehiculeService } from '../services/vehicule.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { BookingService } from '../services/booking.service';
import { Booking } from '../booking/booking.component';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-vehicule-details',
  templateUrl: './vehicule-details.page.html',
  styleUrls: ['./vehicule-details.page.scss'],
  standalone: false,
})
export class VehiculeDetailsPage implements OnInit {
  public vehicule: Vehicule = {
    id: 0,
    model: '',
    type: '',
    poster: '',
    owner: '',
    userId: 0,
    description: '',
    price: 0,
    location: '',
    rating: 0,
  };
  public vehiculeId!: number;
  public pickupDate: string | null = null;
  public dropoffDate: string | null = null;

  constructor(
    private vehiculeService: VehiculeService,
    private route: ActivatedRoute,
    private authService: AuthService,
    private bookingService: BookingService,
    private router: Router,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    this.vehiculeId = Number(this.route.snapshot.paramMap.get('vehiculeId'));
    this.getVehiculeById();
  }

  getVehiculeById() {
    this.vehiculeService.getVehiculeById(this.vehiculeId).subscribe({
      next: (res) => {
        this.vehicule = res;
      },
      error: (err) => {
        console.error('Error fetching vehicule:', err);
      }
    });
  }

  async bookVehicule() {
    if (!this.pickupDate || !this.dropoffDate) {
      console.error('Pickup and dropoff dates are required.');
      return;
    }
    const alert = await this.alertController.create({
      header: 'Confirm Reservation',
      message: `Do you want to reserve this vehicle from ${this.formatDate(this.pickupDate)} to ${this.formatDate(this.dropoffDate)} for ${this.totalPrice} $?`,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Confirm',
          handler: () => {
            const booking: Booking = {
              userId: this.authService.getUserInfo()?.id || 0,
              vehiculeId: this.vehicule.id ?? 0,
              startingDate: this.formatDate(this.pickupDate!),
              endingDate: this.formatDate(this.dropoffDate!),
            };
            this.bookingService.createBooking(booking).subscribe({
              next: (res) => {
                console.log('Booking created successfully', res);
                this.pickupDate = null;
                this.dropoffDate = null;
                this.router.navigate(['bookings', this.authService.getUserInfo()?.id || 0]);
              },
              error: (err) => {
                console.error('Error creating booking:', err);
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  get totalPrice(): number {
    if (!this.pickupDate || !this.dropoffDate) return 0;
    const start = new Date(this.pickupDate);
    const end = new Date(this.dropoffDate);
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays * this.vehicule.price : 0;
  }

  get isDateInvalid(): boolean {
    if (!this.pickupDate || !this.dropoffDate) return false;
    return new Date(this.dropoffDate) <= new Date(this.pickupDate);
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}
