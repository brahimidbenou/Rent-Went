import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MyVehiculesPageRoutingModule } from './my-vehicules-routing.module';

import { MyVehiculesPage } from './my-vehicules.page';
import { MyVehiculeComponent } from '../my-vehicule/my-vehicule.component';
import { SharedModule } from '../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MyVehiculesPageRoutingModule,
    SharedModule
  ],
  declarations: [MyVehiculesPage, MyVehiculeComponent]
})
export class MyVehiculesPageModule {}
