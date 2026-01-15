import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTeamLeadComponent } from './manage-team-lead.component';

describe('ManageTeamLeadComponent', () => {
  let component: ManageTeamLeadComponent;
  let fixture: ComponentFixture<ManageTeamLeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageTeamLeadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTeamLeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
