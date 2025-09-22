import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { VehiculeDetailsPage } from './vehicule-details.page';

const routes: Routes = [
  {
    path: '',
    component: VehiculeDetailsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VehiculeDetailsPageRoutingModule {}
