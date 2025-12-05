import { Component, Inject } from '@angular/core';
import { MatFormField, MatInput } from '@angular/material/input'
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatDialogModule, MatDialog} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { ReactiveFormsModule, FormGroup , FormBuilder, Validators } from '@angular/forms'
import { Courses} from '../services/courses'
import { Course } from '../course/course';

@Component({
  selector: 'app-course-dialog',
  imports: [ MatDatepickerModule , MatInput , MatDialogModule  , MatFormField , MatFormFieldModule , MatSelect , MatOption],
  templateUrl: './course-dialog.html',
  styleUrl: './course-dialog.scss',
})
export class CourseDialog {

 
    form: FormGroup;

    course:Course;

    constructor(
        private fb: FormBuilder,
        private dialogRef: MatDialogRef<CourseDialogComponent>,
        @Inject(MAT_DIALOG_DATA) course:Course,
        private courses: Courses) {

        this.course = course;

        this.form = fb.group({
            description: [course.description, Validators.required],
            category: [course.category, Validators.required],
            releasedAt: [moment(), Validators.required],
            longDescription: [course.longDescription,Validators.required]
        });

    }

    save() {

      const changes = this.form.value;

      this.courses.saveCourse(this.course.id, changes)
          .subscribe();

      this.dialogRef.close(changes);

    }

    close() {
        this.dialogRef.close();
    }
}
