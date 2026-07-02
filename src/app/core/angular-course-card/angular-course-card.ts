import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Course } from '../../courses/model/course';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { CdkNoDataRow } from '@angular/cdk/table';
@Component({
  selector: 'app-angular-course-card',
  imports: [NgFor, NgIf, CommonModule, CdkNoDataRow],
  templateUrl: './angular-course-card.html',
  styleUrl: './angular-course-card.scss',
})
export class AngularCourseCard implements OnInit {
  @Input()
  course: Course;

  @Input()
  cardIndex: number;

  @Output('courseSelected')
  courseEmitter = new EventEmitter<Course>();

  constructor() {}

  ngOnInit(): void {}

  isImageVisible() {
    return this.course && this.course.iconUrl;
  }

  some(course: Course) {
    this.courseEmitter.emit(course);
  }
}
