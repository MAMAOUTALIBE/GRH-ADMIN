import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamPersonalReportComponent } from './team-personal-report.component';

describe('TeamPersonalReportComponent', () => {
  let component: TeamPersonalReportComponent;
  let fixture: ComponentFixture<TeamPersonalReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TeamPersonalReportComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TeamPersonalReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
