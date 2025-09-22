import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { VehiculeDetailsPageRoutingModule } from './vehicule-details-routing.module';

import { VehiculeDetailsPage } from './vehicule-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    VehiculeDetailsPageRoutingModule
  ],
  declarations: [VehiculeDetailsPage]
})
export class VehiculeDetailsPageModule {}
