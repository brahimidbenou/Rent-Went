import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { NewVehiculePageRoutingModule } from './new-vehicule-routing.module';

import { NewVehiculePage } from './new-vehicule.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    NewVehiculePageRoutingModule
  ],
  declarations: [NewVehiculePage]
})
export class NewVehiculePageModule {}
