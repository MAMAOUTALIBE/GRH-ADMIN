import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageTeamMemberComponent } from './manage-team-member.component';

describe('ManageTeamMemberComponent', () => {
  let component: ManageTeamMemberComponent;
  let fixture: ComponentFixture<ManageTeamMemberComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageTeamMemberComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ManageTeamMemberComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
