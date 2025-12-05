import { Component , EventEmitter, inject, Input , OnInit , Output } from '@angular/core';
import { Course } from '../model/course'
import {MatCardModule} from '@angular/material/card';
import {MatDialogConfig, MatDialogModule , MatDialog} from '@angular/material/dialog';
import { filter , map, tap} from 'rxjs/operators'
import { RouterLink } from '@angular/router'
import { MatButtonModule } from '@angular/material/button'
import { CourseDialog } from '../course-dialog/course-dialog'


@Component({
  selector: 'app-course-card-list',
  imports: [MatCardModule,MatDialogModule , RouterLink, MatButtonModule],
  templateUrl: './course-card-list.html',
  styleUrl: './course-card-list.scss',
})
export class CourseCardList implements OnInit {


  @Input() courses: Course[] = []
  dialog = inject(MatDialog);  // ← FIX

  @Output() 
  private coursesChanged = new EventEmitter()

  constructor(){

  }


  ngOnInit(): void {
    
  }

    editCourse(course: Course) {

        const dialogConfig = new MatDialogConfig();

        dialogConfig.disableClose = true;
        dialogConfig.autoFocus = true;
        dialogConfig.width = "400px";

        dialogConfig.data = course;

        const dialogRef = this.dialog.open(CourseDialog, dialogConfig);

        dialogRef.afterClosed()
            .pipe(
                filter(val => !!val),
                tap(() => this.coursesChanged.emit())

            )
            .subscribe();


    }

}
