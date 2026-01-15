import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeDashboard4Component } from './employee-dashboard-4.component';

describe('EmployeeDashboard4Component', () => {
  let component: EmployeeDashboard4Component;
  let fixture: ComponentFixture<EmployeeDashboard4Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeDashboard4Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeDashboard4Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
