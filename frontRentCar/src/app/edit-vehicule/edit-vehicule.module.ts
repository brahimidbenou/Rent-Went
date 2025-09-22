import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EditVehiculePageRoutingModule } from './edit-vehicule-routing.module';

import { EditVehiculePage } from './edit-vehicule.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReactiveFormsModule,
    EditVehiculePageRoutingModule
  ],
  declarations: [EditVehiculePage]
})
export class EditVehiculePageModule {}
