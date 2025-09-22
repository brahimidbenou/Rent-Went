import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { VehiculeService } from '../services/vehicule.service';
import { Vehicule } from '../vehicule/vehicule.component';
import { BookingService } from '../services/booking.service';
import { AlertController } from '@ionic/angular';

export interface Booking {
  id?: number;
  userId: number;
  vehiculeId: number;
  startingDate: string;
  endingDate: string;
}

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss'],
  standalone: false
})
export class BookingComponent implements OnInit {
  @Input() booking!: Booking;
  @Output() deletedBooking = new EventEmitter<number>();
  public vehicule!: Vehicule;

  rating: number = 0;

  constructor(private vehiculeService: VehiculeService, private bookingService: BookingService, private alertController: AlertController) { }

  ngOnInit() {
    this.getbookedVehicules();
  }

  getbookedVehicules() { 
    return this.vehiculeService.getVehiculeById(this.booking.vehiculeId).subscribe({
      next: (res) => {
        console.log(res);
        this.vehicule = res;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  async deleteBooking() {
    const alert = await this.alertController.create({
      header: 'Cancel Booking',
      message: 'Are you sure you want to cancel this booking?',
      buttons: [
        {
          text: 'No',
          role: 'cancel',
        },
        {
          text: 'Yes',
          role: 'destructive',
          handler: () => {
            this.bookingService.deleteBooking(this.booking.id!).subscribe({
              next: (res) => {
                console.log('Booking deleted successfully:', res);
                this.deletedBooking.emit(this.booking.id);
              },
              error: (err) => {
                console.error('Error deleting booking:', err);
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  setRating(star: number) {
    this.rating = star;
  }

  submitRating() {
    this.vehiculeService.rateVehicule(this.vehicule.id!, this.rating).subscribe({
      next: (res) => {
        console.log('Rating submitted successfully:', res);
        this.getbookedVehicules();
      },
      error: (err) => {
        console.error('Error submitting rating:', err);
      }
    });
  }
}
