import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditVehiculePage } from './edit-vehicule.page';

describe('EditVehiculePage', () => {
  let component: EditVehiculePage;
  let fixture: ComponentFixture<EditVehiculePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EditVehiculePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
