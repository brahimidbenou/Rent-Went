import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { AccountComponent } from '../account/account.component';
import { NavbarComponent } from '../navbar/navbar.component';

@NgModule({
  declarations: [AccountComponent, NavbarComponent],
  imports: [CommonModule, IonicModule, RouterModule],
  exports: [AccountComponent, NavbarComponent]
})
export class SharedModule {}
