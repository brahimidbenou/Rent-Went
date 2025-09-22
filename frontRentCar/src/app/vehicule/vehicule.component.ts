import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export interface Vehicule {
    id?: number;
    model: string;
    type: string;
    poster: string;
    owner: string;
    userId: number;
    description: string;
    price: number;
    location: string;
    rating: number;
}  

@Component({
  selector: 'app-vehicule',
  templateUrl: './vehicule.component.html',
  styleUrls: ['./vehicule.component.scss'],
  standalone: false
})
export class VehiculeComponent{
  @Input() vehicule!: Vehicule;
  isMine: boolean = false;

  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit() {
    const user = this.authService.getUserInfo();
    this.isMine = user != null && this.vehicule.userId === user.id;
  }

  goToDetails() {
    this.router.navigate(['vehicule-details', this.vehicule.id]);
  }
}