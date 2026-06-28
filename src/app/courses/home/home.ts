import { Component, OnInit } from '@angular/core';
import { Course, sortCoursesBySeqNo } from '../model/course';
import { Courses } from '../services/courses';
import { fromEvent, interval, Observable, of, timer } from 'rxjs';
import { LoadingService } from '../../shared/loading/loading-service';
import { first, map, tap } from 'rxjs/operators';
import { AsyncPipe } from '@angular/common';
import { MatTabsModule } from '@angular/material/tabs';
import { CourseCardList } from '../course-card-list/course-card-list';

@Component({
  selector: 'app-home',
  imports: [AsyncPipe, MatTabsModule, CourseCardList],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  providers: [Courses],
})
export class Home implements OnInit {
  beginnerCourses$: Observable<Course[]> = new Observable();
  advancedCourses$: Observable<Course[]> = new Observable();

  constructor(
    private courses: Courses,
    private loading: LoadingService,
  ) {}
  data: Observable<number>;
  ngOnInit(): void {
    this.reloadCourses();

    this.data = of(1, 2, 3, 4);

    this.data.pipe(map((x) => x * x));
    const interval$ = interval(1000);

    const sub = interval$.subscribe((val) => console.log('stream 1 =>' + val));
    setTimeout(() => sub.unsubscribe(), 5000);
    //  const timer$ = timer(9000 , 1000)
    //  timer$.subscribe(val => console.log('stream 1 =>' + val))

    const click$ = fromEvent(document, 'click');

    click$.subscribe(
      (evt) => console.log(evt),
      (error) => console.log(error), // if error it will not go to complete
      () => console.log('completed'),
    );
  }

  reloadCourses() {
    const courses$ = this.courses.loadAllCourses();

    this.beginnerCourses$ = this.filterByCategory(courses$, 'BEGINNER');

    this.advancedCourses$ = this.filterByCategory(courses$, 'ADVANCED');
  }

  filterByCategory(courses$: Observable<Course[]>, category: string) {
    console.log(courses$, 'homeeeeeeeeeeeeeeeeeee');
    return this.loading
      .showLoaderUntilCompleted(courses$)
      .pipe(
        map((courses) =>
          courses.filter((course) => course.category == category).sort(sortCoursesBySeqNo),
        ),
      );
  }
}
