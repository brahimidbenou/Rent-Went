import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserService, User } from '../services/user.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-edit-account',
  templateUrl: './edit-account.page.html',
  styleUrls: ['./edit-account.page.scss'],
  standalone: false
})
export class EditAccountPage implements OnInit {
  editForm!: FormGroup;
  loading = false;
  successMsg = '';
  errorMsg = '';
  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private fb: FormBuilder,
    private authservice: AuthService,
    private userService: UserService,
    private router: Router,
    private alertController: AlertController
  ) { }

  ngOnInit() {
    const userInfo = this.authservice.getUserInfo();
    this.editForm = this.fb.group({
      name: [userInfo?.name || '', Validators.required],
      email: [userInfo?.email || '', [Validators.required, Validators.email]],
      password: [''],
      confirmPassword: ['']
    }, { validators: this.passwordsMatchValidator });
  }

  passwordsMatchValidator(form: FormGroup) {
    const password = form.get('password')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    return password === confirmPassword ? null : { passwordMismatch: true };
  }

  cancelEdit() {
    this.router.navigate(['/home']);
  }

  onSubmit() {
    if (this.editForm.invalid) return;
    this.loading = true;
    this.successMsg = '';
    this.errorMsg = '';
    const user: User = {
      id: this.authservice.getUserInfo()?.id,
      ...this.editForm.value
    };
    const passwordChanged = !!user.password;
    if (!passwordChanged) {
      delete user.password;
    }
    this.userService.updateUser(user).subscribe({
      next: () => {
        const email = this.editForm.value.email;
        if (passwordChanged) {
          this.authservice.login({ email, password: this.editForm.value.password }).subscribe({
            next: (res) => {
              this.authservice.saveToken(res.token);
              this.authservice.saveUserInfo(res.userInfo);
              this.successMsg = 'Account updated and session refreshed!';
              this.loading = false;
            },
            error: () => {
              this.successMsg = 'Account updated, but failed to refresh session. Please log in again.';
              this.loading = false;
            }
          });
        } else {
          this.successMsg = 'Account updated successfully!';
          this.loading = false;
        }
      },
      error: (err) => {
        this.errorMsg = err?.error?.message || 'Update failed.';
        this.loading = false;
      }
    });
  }

  async deleteAccount() {
    const alert = await this.alertController.create({
      header: 'Delete Account',
      message: 'Are you sure you want to delete your account? This action cannot be undone.',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel',
        },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            this.userService.deleteUser().subscribe({
              next: () => {
                this.authservice.logout();
                this.router.navigate(['/login']);
              },
              error: (err) => {
                this.errorMsg = err?.error?.message || 'Failed to delete account.';
              }
            });
          }
        }
      ]
    });
    await alert.present();
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }
}
