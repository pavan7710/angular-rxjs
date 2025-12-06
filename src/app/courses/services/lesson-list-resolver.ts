import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { Courses } from '../services/courses'
import { LessonSummary } from '../model/lesson-summary'

export const lessonListResolver: ResolveFn<LessonSummary[]> = (route, state) => {
  const lessonUrl = route.queryParams['lessonUrl']
  console.log(inject(Courses).loadAllCourseLessonsSummary(lessonUrl))
  return inject(Courses).loadAllCourseLessonsSummary(lessonUrl)
};



