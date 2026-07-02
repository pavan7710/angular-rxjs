import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularCourseCard } from './angular-course-card';

describe('AngularCourseCard', () => {
  let component: AngularCourseCard;
  let fixture: ComponentFixture<AngularCourseCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AngularCourseCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AngularCourseCard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
