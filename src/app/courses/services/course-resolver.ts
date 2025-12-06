import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { Courses } from '../services/courses';
import { Course } from '../model/course';
import { first } from 'rxjs';

export const CourseResolver: ResolveFn<Course> = (route) => {
  const courseUrl = route.paramMap.get('courseUrl')!;
  console.log(route)
  return inject(Courses).loadCourseByUrl(courseUrl).pipe(
    first()
  )
};
