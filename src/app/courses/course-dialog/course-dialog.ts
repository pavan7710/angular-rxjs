// ...existing code...
import { Component, Inject, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button'
import { provideNativeDateAdapter } from '@angular/material/core';
import moment from 'moment';

// import * as moment from 'moment';

import { Courses } from '../services/courses';
import { Course } from '../model/course';

@Component({
  selector: 'app-course-dialog',
  imports: [
    MatDatepickerModule,
    MatInputModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatButtonModule
  ],
  templateUrl: './course-dialog.html',
  styleUrls: ['./course-dialog.scss'],
  providers : [Courses , provideNativeDateAdapter()]
})
export class CourseDialog implements OnInit {

  form: FormGroup;
  course: Course;

  ngOnInit(): void {
    console.log(this.course)
  }

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CourseDialog>,
    @Inject(MAT_DIALOG_DATA) course: Course,
    private courses: Courses
  ) {
    this.course = course;

    this.form = fb.group({
      description: [course?.description || '', Validators.required],
      category: [course?.category || '', Validators.required],
      releasedAt: [moment().toDate(), Validators.required],
      longDescription: [course?.longDescription || '', Validators.required]
    });
  }

  save() {
    // const changes = this.form.value;

    // // if Courses.saveCourse doesn't exist yet, implement it in the service.
    // this.courses.saveCourse(this.course.id, changes)
    //   .subscribe({
    //     next: () => { /* handle success if needed */ },
    //     error: () => { /* handle error if needed */ }
    //   });

    // this.dialogRef.close(changes);
  }

  close() {
    this.dialogRef.close();
  }
}
// ...existing code...