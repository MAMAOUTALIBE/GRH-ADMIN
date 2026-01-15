import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeDashboard3Component } from './employee-dashboard-3.component';

describe('EmployeeDashboard3Component', () => {
  let component: EmployeeDashboard3Component;
  let fixture: ComponentFixture<EmployeeDashboard3Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeDashboard3Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeDashboard3Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
