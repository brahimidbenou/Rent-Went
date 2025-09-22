import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NewVehiculePage } from './new-vehicule.page';

describe('NewVehiculePage', () => {
  let component: NewVehiculePage;
  let fixture: ComponentFixture<NewVehiculePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NewVehiculePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
