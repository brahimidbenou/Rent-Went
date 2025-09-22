import { Component, OnInit } from '@angular/core';
import { Vehicule } from '../vehicule/vehicule.component';
import { VehiculeService } from '../services/vehicule.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-vehicules',
  templateUrl: './my-vehicules.page.html',
  styleUrls: ['./my-vehicules.page.scss'],
  standalone: false,
})
export class MyVehiculesPage implements OnInit {
  public myVehicules!: Vehicule[];
  public page: number = 0;
  public size: number = 10;
  public totalElements: number = 0;
  public loadingMore: boolean = false;
  public headerScrolled: boolean = false;

  constructor(private vehiculeService: VehiculeService, private router: Router) { }

  ngOnInit() {
    this.getMyVehicules();
  }

  getMyVehicules(page: number = 0) {
    return this.vehiculeService.getMyVehicules().subscribe({
      next: (res) => {
        console.log('My vehicules fetched successfully:', res);
        this.myVehicules = res.content;
        this.page = res.number;
        this.totalElements = res.totalElements;
      },
      error: (err) => {
        console.error('Error fetching my vehicules:', err);
      }
    })
  }

  addVehicule() {
    this.router.navigate(['new-vehicule']);
  }

  refreshVehicules() {
    this.getMyVehicules();
  }

  onScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.headerScrolled = scrollTop > 0;
  }

  async loadMore(event: any) {
    if (this.myVehicules.length >= this.totalElements) {
      event.target.disabled = true;
      event.target.complete();
      return;
    }
    this.loadingMore = true;
    this.page++;
    setTimeout(() => {
      this.vehiculeService.getMyVehicules(this.page, this.size).subscribe({
        next: (res) => {
          this.myVehicules = this.myVehicules.concat(res.content);
          this.page = res.number;
          this.totalElements = res.totalElements;
          this.loadingMore = false;
          if (this.myVehicules.length >= this.totalElements) {
            event.target.disabled = true;
          }
          event.target.complete();
        },
        error: (err) => {
          console.error('Error loading more vehicules:', err);
          this.loadingMore = false;
          event.target.complete();
        }
      })
    }, 500);
  }
}
