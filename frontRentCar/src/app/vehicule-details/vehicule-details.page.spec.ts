import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VehiculeDetailsPage } from './vehicule-details.page';

describe('VehiculeDetailsPage', () => {
  let component: VehiculeDetailsPage;
  let fixture: ComponentFixture<VehiculeDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(VehiculeDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
