import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EditVehiculePage } from './edit-vehicule.page';

const routes: Routes = [
  {
    path: '',
    component: EditVehiculePage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class EditVehiculePageRoutingModule {}
