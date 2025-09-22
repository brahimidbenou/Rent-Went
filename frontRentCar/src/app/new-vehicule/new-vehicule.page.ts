import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Vehicule } from '../vehicule/vehicule.component';
import { VehiculeService } from '../services/vehicule.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-vehicule',
  templateUrl: './new-vehicule.page.html',
  styleUrls: ['./new-vehicule.page.scss'],
  standalone: false,
})
export class NewVehiculePage implements OnInit {
  vehiculeForm!: FormGroup;
  loading = false;
  successMsg = '';
  errorMsg = '';

  constructor(
    private fb: FormBuilder,
    private vehiculeService: VehiculeService,
    private authService: AuthService,
    private router: Router
  ) { }

  ngOnInit() {
    this.vehiculeForm = this.fb.group({
      model: ['', Validators.required],
      type: ['', Validators.required],
      location: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      poster: ['', Validators.required],
      description: ['']
    });
  }

  onSubmit() {
    if (this.vehiculeForm.invalid) return;
    this.loading = true;
    this.successMsg = '';
    this.errorMsg = '';
    const vehicule: Vehicule = {
      ...this.vehiculeForm.value,
      userId: this.authService.getUserInfo()?.id || -1,
      owner: this.authService.getUserInfo()?.name || 'Unknown Owner',
      rating: 0
    };
    console.log('Creating vehicule:', vehicule);
    this.vehiculeService.createVehicule(vehicule).subscribe({
      next: () => {
        this.successMsg = 'Vehicule created successfully!';
        this.loading = false;
        this.vehiculeForm.reset();
        this.router.navigate(['/my-vehicules']);
      },
      error: (err) => {
        this.errorMsg = err?.error?.message || 'Creation failed.';
        this.loading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['/my-vehicules']);
  }
}
