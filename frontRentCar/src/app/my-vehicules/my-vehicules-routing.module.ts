import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MyVehiculesPage } from './my-vehicules.page';

const routes: Routes = [
  {
    path: '',
    component: MyVehiculesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MyVehiculesPageRoutingModule {}
