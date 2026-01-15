import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTimeOffApproverComponent } from './manage-time-off-approver.component';

describe('ManageTimeOffApproverComponent', () => {
  let component: ManageTimeOffApproverComponent;
  let fixture: ComponentFixture<ManageTimeOffApproverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageTimeOffApproverComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTimeOffApproverComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
