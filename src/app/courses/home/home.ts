import { Component , OnInit } from '@angular/core';
import { Course , sortCoursesBySeqNo } from '../model/course'
import { Courses } from '../services/courses'
import { Observable } from 'rxjs';
import { LoadingService } from '../../shared/loading/loading-service'
import { map } from 'rxjs/operators'
import { ɵEmptyOutletComponent } from "@angular/router";
import { AsyncPipe, NgFor } from '@angular/common'
import {MatTabsModule} from '@angular/material/tabs';
import { CourseCardList } from '../course-card-list/course-card-list'



@Component({
  selector: 'app-home',
  imports: [AsyncPipe, NgFor , MatTabsModule, CourseCardList],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  providers : [Courses]
})
export class Home implements OnInit {

  beginnerCourses$: Observable<Course[]> = new Observable();
    advancedCourses$: Observable<Course[]> = new Observable()

  constructor(private courses: Courses , private loading: LoadingService){

  }

  ngOnInit(): void {
      this.reloadCourses()
  }

  reloadCourses(){
      const courses$ = this.courses.loadAllCourses();

      this.beginnerCourses$ = this.filterByCategory(courses$ , "BEGINNER");

      this.advancedCourses$ = this.filterByCategory(courses$ , "ADVANCED")

      console.log(this.beginnerCourses$)
  }


  filterByCategory(courses$: Observable<Course[]>, category:string) {
    return this.loading.showLoaderUntilCompleted(courses$)
      .pipe(
        map(courses => courses.filter(course => course.category == category).sort(sortCoursesBySeqNo))
      );
  }

}
