import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http'
import { map, shareReplay } from 'rxjs/operators';
import { Course } from '../model/course'
import { Observable } from 'rxjs';

@Injectable()
export class Courses {
      constructor(private http:HttpClient){
        console.log("pavan")
      }
      loadAllCourses():Observable<Course[]>{
        return this.http.get<{payload : Course[]}>('/api/courses')
        .pipe(
          map(res => res["payload"]),
          shareReplay()
        )
      }
}
