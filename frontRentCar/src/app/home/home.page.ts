import { Component, OnInit } from '@angular/core';
import { Vehicule } from '../vehicule/vehicule.component';
import { VehiculeService } from '../services/vehicule.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage implements OnInit {
  public vehicules: Vehicule[] = [];
  public headerScrolled: boolean = false;
  public search: string = '';
  public page: number = 0;
  public size: number = 10;
  public totalElements: number = 0;
  public loadingMore: boolean = false;

  constructor(private vehiculeService: VehiculeService) { }
  
  ngOnInit(): void {
    this.getVehicules();
  }

  getVehicules(page: number = 0) {
    this.vehiculeService.getVehicules(page, this.size).subscribe({
      next: (res) => { 
        console.log('Vehicules fetched successfully:', res);
        this.vehicules = res.content;
        this.page = res.number;
        this.totalElements = res.totalElements;
      },
      error: (err) => {
        console.error('Error fetching vehicules:', err);
      }
    })
  }

  searchVehicules() {
    if (this.search.trim() === '') {
      this.getVehicules();
      return;
    }
    this.vehiculeService.searchVehicules(this.search).subscribe({
      next: (res) => {
        console.log('Search results:', res);
        this.vehicules = res;
      },
      error: (err) => {
        this.vehicules = [];
        console.error('Error searching vehicules:', err);
      }
    });
  }

  onScroll(event: any) {
    const scrollTop = event.detail.scrollTop;
    this.headerScrolled = scrollTop > 0;
  }

  async loadMore(event: any) {
    if (this.vehicules.length >= this.totalElements) {
      event.target.disabled = true;
      event.target.complete();
      return;
    }
    this.loadingMore = true;
    this.page += 1;
    setTimeout(() => {
      this.vehiculeService.getVehicules(this.page, this.size).subscribe({
        next: (res) => {
          this.vehicules = this.vehicules.concat(res.content);
          this.page = res.number;
          this.totalElements = res.totalElements;
          this.loadingMore = false;
          if (this.vehicules.length >= this.totalElements) {
            event.target.disabled = true;
          }
          event.target.complete();
        },
        error: (err) => {
          this.loadingMore = false;
          event.target.complete();
          console.error('Error fetching more vehicules:', err);
        }
      });
    }, 700);
  }
}
