import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Vehicule } from '../vehicule/vehicule.component';
import { VehiculeService } from '../services/vehicule.service';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-vehicule',
  templateUrl: './my-vehicule.component.html',
  styleUrls: ['./my-vehicule.component.scss'],
  standalone: false
})
export class MyVehiculeComponent  implements OnInit {
  @Input() myVehicule!: Vehicule;
  @Output() deletedVehicule = new EventEmitter<number>();

  constructor(private vehiculeService: VehiculeService, private alertController: AlertController, private router: Router) { }

  ngOnInit() { }
  
  async deleteVehicule() {
    const alert = await this.alertController.create({
      header: 'Delete Vehicle',
      message: 'Are you sure you want to delete this vehicle? This action cannot be undone.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            if (this.myVehicule.id !== undefined) {
              this.vehiculeService.deleteVehicule(this.myVehicule.id).subscribe({
                next: () => {
                  console.log('Vehicule deleted successfully');
                  this.deletedVehicule.emit(this.myVehicule.id);
                },
                error: (err) => {
                  console.error('Error deleting vehicule:', err);
                }
              });
            } else {
              console.error('Vehicule id is undefined. Cannot delete.');
            }
          }
        }
      ]
    });
    await alert.present();
  }

  editVehicule() {
    this.router.navigate(['edit-vehicule', this.myVehicule.id])
  }

}
