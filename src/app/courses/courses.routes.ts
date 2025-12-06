import { Routes } from '@angular/router'
import { Home } from './home/home'
import { Courses } from './services/courses'
import { CourseResolver } from './services/course-resolver'
import { lessonListResolver } from './services/lesson-list-resolver'
import { Course } from './course/course'
import { LessonListComponent } from './lesson-list-component/lesson-list-component'
import { LessonDetailComponent } from './lesson-detail-component/lesson-detail-component'

export const coursesRoutes: Routes = [
    {
        path: "",
        component: Home
    },
    {
        path: ":courseUrl",
        component: Course,

        children : [
            {
                path : "",
                component : LessonListComponent,
                resolve : {
                    lessonddds :lessonListResolver
                }
            },
            {
                path : "lessons/:lessonSeqNo",
                component : LessonDetailComponent
            }
        ],

       resolve : {
            course : CourseResolver
       },
       providers : [Courses]
    }
];
