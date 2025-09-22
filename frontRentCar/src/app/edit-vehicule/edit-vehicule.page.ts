import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VehiculeService } from '../services/vehicule.service';
import { AuthService } from '../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Vehicule } from '../vehicule/vehicule.component';

@Component({
  selector: 'app-edit-vehicule',
  templateUrl: './edit-vehicule.page.html',
  styleUrls: ['./edit-vehicule.page.scss'],
  standalone: false
})
export class EditVehiculePage implements OnInit {
  editForm!: FormGroup;
  vehiculeId!: number;
  vehiculeRating: number = 0;
  loading = false;
  successMsg = '';
  errorMsg = '';

  constructor(private fb: FormBuilder, private vehiculeService: VehiculeService, private authService: AuthService, private router: Router, private route: ActivatedRoute,) { }

  ngOnInit() {
    this.vehiculeId = Number(this.route.snapshot.paramMap.get('vehiculeId'))
    this.editForm = this.fb.group({
      model: ['', Validators.required],
      type: ['', Validators.required],
      location: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      poster: ['', Validators.required],
      description: ['']
    });

    this.vehiculeService.getVehiculeById(this.vehiculeId).subscribe((vehicule: Vehicule) => {
      if (vehicule) {
        this.vehiculeRating = vehicule.rating; 
        this.editForm.patchValue({
          model: vehicule.model,
          type: vehicule.type,
          location: vehicule.location,
          price: vehicule.price,
          poster: vehicule.poster,
          description: vehicule.description
        });
      }
    });
  }

  cancel() {
    this.router.navigate(['/my-vehicules']);
  }

  onSubmit() {
    if (this.editForm.invalid) return; 
    this.loading = true;
    this.successMsg = '';
    this.errorMsg = '';
    const updatedVehicule: Vehicule = {
      id: this.vehiculeId,
      userId: this.authService.getUserInfo()?.id!,
      owner: this.authService.getUserInfo()?.name || 'Unknown Owner',
      rating: this.vehiculeRating,
      ...this.editForm.value
    }
    this.vehiculeService.updateVehicule(this.vehiculeId, updatedVehicule).subscribe({
      next: () => {
        this.successMsg = 'Vehicule updated successfully!';
        this.loading = false;
        this.editForm.reset();
        this.router.navigate(['/my-vehicules']);
      },
      error: (err) => {
        this.errorMsg = err?.error?.message || 'Update failed.';
        this.loading = false;
      }
    });
  }
}
