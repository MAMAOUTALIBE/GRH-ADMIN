import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditReviewTypeComponent } from './edit-review-type.component';

describe('EditReviewTypeComponent', () => {
  let component: EditReviewTypeComponent;
  let fixture: ComponentFixture<EditReviewTypeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EditReviewTypeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditReviewTypeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
