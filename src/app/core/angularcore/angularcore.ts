import { Component } from '@angular/core';
import { AngularCourseCard } from '../angular-course-card/angular-course-card';
import { Course } from '../../courses/model/course';
import { COURSES } from '../../../db-data';
import { CommonModule, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-angularcore',
  imports: [AngularCourseCard, NgFor, NgIf, CommonModule],
  templateUrl: './angularcore.html',
  styleUrl: './angularcore.scss',
})
export class Angularcore {
  courses = COURSES;

  onCourseSelected(course: Course) {
    console.log('Angular core component', course);
  }
}
