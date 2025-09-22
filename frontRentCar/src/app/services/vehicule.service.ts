import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Vehicule } from '../vehicule/vehicule.component';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})

export class VehiculeService {
  private apiUrl = "http://localhost:8081/vehicules";

  constructor(private http: HttpClient, private authService: AuthService) { }

  createVehicule(vehicule: Vehicule): Observable<Vehicule> {
    return this.http.post<Vehicule>(`${this.apiUrl}`, vehicule, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    });
  }
  
  getVehicules(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/page?page=${page}&size=${size}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    });
  }

  getVehiculeById(id: number): Observable<Vehicule> { 
    return this.http.get<Vehicule>(`${this.apiUrl}/${id}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    })
  }

  getMyVehicules(page: number = 0, size: number = 10): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/myVehicules/${this.authService.getUserInfo()?.id!}?page=${page}&size=${size}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    });
  }

  searchVehicules(search: string): Observable<Vehicule[]> { 
    console.log('Searching for vehicules with query:', search);
    return this.http.get<Vehicule[]>(`${this.apiUrl}/search?search=${search}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      },
    });
  }

  updateVehicule(id: number, vehicule: Vehicule) {
    return this.http.put<Vehicule>(`${this.apiUrl}/update/${id}`, vehicule, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      }
    });
  }

  deleteVehicule(id: number) { 
    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: {
        'Authorization': `Bearer ${this.authService.getToken()}`
      }
    });
  }

  rateVehicule(vehiculeId: number, rating: number) {
    return this.http.put(
      `${this.apiUrl}/rate/${vehiculeId}?rating=${rating}`,
      null,
      {
        headers: {
          'Authorization': `Bearer ${this.authService.getToken()}`
        }
      }
    );
  }
}
