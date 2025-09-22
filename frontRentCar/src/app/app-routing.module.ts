import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { LoginGuard } from './guards/login.guard';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule),
    canActivate: [AuthGuard]
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadChildren: () => import('./login/login.module').then( m => m.LoginPageModule),
    canActivate: [LoginGuard]
  },
  {
    path: 'vehicule-details/:vehiculeId',
    loadChildren: () => import('./vehicule-details/vehicule-details.module').then( m => m.VehiculeDetailsPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'bookings/:userId',
    loadChildren: () => import('./bookings/bookings.module').then( m => m.BookingsPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'my-vehicules',
    loadChildren: () => import('./my-vehicules/my-vehicules.module').then( m => m.MyVehiculesPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'new-vehicule',
    loadChildren: () => import('./new-vehicule/new-vehicule.module').then( m => m.NewVehiculePageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'edit-account',
    loadChildren: () => import('./edit-account/edit-account.module').then( m => m.EditAccountPageModule),
    canActivate: [AuthGuard]
  },
  {
    path: 'signup',
    loadChildren: () => import('./signup/signup.module').then( m => m.SignupPageModule),
    canActivate: [LoginGuard]
  },
  {
    path: 'loading',
    loadChildren: () => import('./loading/loading.module').then( m => m.LoadingPageModule)
  },
  {
    path: 'edit-vehicule/:vehiculeId',
    loadChildren: () => import('./edit-vehicule/edit-vehicule.module').then( m => m.EditVehiculePageModule)
  },


];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
