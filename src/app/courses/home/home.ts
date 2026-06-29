import { Component, OnInit } from '@angular/core';
import { Course, sortCoursesBySeqNo } from '../model/course';
import { Courses } from '../services/courses';
import { concat, fromEvent, interval, merge, Observable, of, range, timer } from 'rxjs';
import { LoadingService } from '../../shared/loading/loading-service';
import { first, map, mergeMap, takeLast, takeUntil, tap } from 'rxjs/operators';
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

    // this.data = of(1,2,3)

    // this.data.pipe(
    //  map(x => x*x),
    // )
    //  const interval$ =  interval(1000)

    // const sub =  interval$.subscribe(val => console.log('stream 1 =>' + val))
    // setTimeout(() => sub.unsubscribe() , 5000)
    // //  const timer$ = timer(9000 , 1000)
    // //       timer$.subscribe(val => console.log('stream 1 =>' + val))

    // const click$ = fromEvent(document , 'click')

    // click$.subscribe(
    //   evt => console.log(evt),
    //   error => console.log(error),  // if error it will not go to complete
    //   () => console.log("completed"),
    // )

    //////////////////////////////////////////////////////////////////// video 15

    const source1$ = of(1, 2, 3);
    const source2$ = of(4, 5, 6);
    const source3$ = of(7, 8, 9);

    const result$ = concat(source1$, source2$, source3$);
    // result$.subscribe( val => console.log(val))
    // result$.subscribe(console.log)

    const source4$ = interval(1000);
    const source5$ = of(4, 5, 6);
    const source6$ = of(7, 8, 9);

    const result6$ = concat(source4$, source5$, source6$); // replace concat with merge and see the difference
    // result$.subscribe( val => console.log(val))
    // result6$.subscribe(console.log)

    //////////////////////////////////////////// video 18

    // merge exampe

    // const merge1$ = interval(1000);
    // const merge2$ = merge1$.pipe(map(val => 10 * val));
    // const mresult$ = merge(merge1$ , merge2$)

    // mresult$.subscribe(console.log)

    const mmerge1$ = of(1, 2, 3);
    const merge2$ = of(4, 5, 6);
    const mmresult$ = merge(mmerge1$, merge2$);

    mmresult$.subscribe(console.log);

    //  unsubcription
    //////////////////////////////////////////////////////video 21

    const sub$ = interval(1000);
    const sub2 = sub$.subscribe(console.log);

    setTimeout(() => sub2.unsubscribe(), 5000);

    // take

    const source = interval(1000);
    const clicks = fromEvent(document, 'click');
    const result = source.pipe(takeUntil(clicks));
    result.subscribe((x) => console.log(x, 'take '));

    const many = range(1, 100);
    console.log(many, 'many');
    const lastThree = many.pipe(takeLast(3));
    lastThree.subscribe((x) => console.log(x, 'take last'));
  }

  reloadCourses() {
    const courses$ = this.courses.loadAllCourses();
    const lastthree = courses$.pipe(takeLast(3));
    console.log(lastthree, '333333333333333');
    lastthree.subscribe((x) => console.log(x, 'last three'));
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
