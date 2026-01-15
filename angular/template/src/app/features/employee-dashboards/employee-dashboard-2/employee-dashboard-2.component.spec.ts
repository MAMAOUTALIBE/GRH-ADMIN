import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeDashboard2Component } from './employee-dashboard-2.component';

describe('EmployeeDashboard2Component', () => {
  let component: EmployeeDashboard2Component;
  let fixture: ComponentFixture<EmployeeDashboard2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeDashboard2Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeDashboard2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
