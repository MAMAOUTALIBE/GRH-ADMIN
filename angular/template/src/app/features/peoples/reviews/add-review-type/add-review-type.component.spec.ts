import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddReviewTypeComponent } from './add-review-type.component';

describe('AddReviewTypeComponent', () => {
  let component: AddReviewTypeComponent;
  let fixture: ComponentFixture<AddReviewTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddReviewTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddReviewTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
