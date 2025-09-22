import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyVehiculesPage } from './my-vehicules.page';

describe('MyVehiculesPage', () => {
  let component: MyVehiculesPage;
  let fixture: ComponentFixture<MyVehiculesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MyVehiculesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
