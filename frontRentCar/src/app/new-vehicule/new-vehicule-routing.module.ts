import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { NewVehiculePage } from './new-vehicule.page';

const routes: Routes = [
  {
    path: '',
    component: NewVehiculePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class NewVehiculePageRoutingModule {}
