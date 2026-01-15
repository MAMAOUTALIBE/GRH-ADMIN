import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeeOfficeComponent } from './employee-office.component';

describe('EmployeeOfficeComponent', () => {
  let component: EmployeeOfficeComponent;
  let fixture: ComponentFixture<EmployeeOfficeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EmployeeOfficeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeeOfficeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
