// ...existing code...
import {
  Component,
  ElementRef,
  Inject,
  OnInit,
  AfterViewInit,
  ViewChild,
  inject,
} from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import moment from 'moment';

// import * as moment from 'moment';

import { Courses } from '../services/courses';
import { Course } from '../model/course';
import { concatMap, exhaustMap, filter, mergeMap } from 'rxjs/operators';
import { fromPromise } from 'rxjs/internal/observable/innerFrom';
import { fromEvent, Subject } from 'rxjs';

@Component({
  selector: 'app-course-dialog',
  imports: [
    MatDatepickerModule,
    MatInputModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatButtonModule,
  ],
  templateUrl: './course-dialog.html',
  styleUrls: ['./course-dialog.scss'],
  providers: [Courses, provideNativeDateAdapter()],
})
export class CourseDialog implements OnInit, AfterViewInit {
  form: FormGroup;
  course: Course;
  private host = inject(ElementRef);

  @ViewChild('saveButton', { static: false }) saveButton!: ElementRef<HTMLButtonElement>;
  saveClick$ = new Subject<void>();

  ngOnInit(): void {
    console.log(this.course);
    // this.form.valueChanges.subscribe(console.log)

    //  subscribe inside the subscribe. it is not a good pratice
    // this.form.valueChanges
    // .pipe(
    //   filter( () => this.form.valid )
    // )
    // .subscribe(val =>{
    //    const saveCourse$ = fromPromise(
    //      fetch(`/api/courses/${this.course.id}` , {
    //       method : 'PUT',
    //       body : JSON.stringify(val),
    //       headers : {
    //         'content-type' : 'application/json'
    //       }
    //     }))
    //     saveCourse$.subscribe()
    // })
    // ---------------------------------------------------------------------------------------------------------
    //  define function seperately
    // this.form.valueChanges
    // .pipe(
    //   filter( () => this.form.valid )
    // )
    // .subscribe(val =>{
    //    const saveCourse$ = this.saveCourse(val)
    //     saveCourse$.subscribe()
    // })
    // -------------------------------------------------------------------------------------------------------------
    ///////////////////////////////////////////////////////// using concat map ( one after another)
    // this.form.valueChanges
    // .pipe(
    //   filter( () => this.form.valid ),
    //   concatMap(changes => this.saveCourse(changes))
    // )
    // .subscribe()

    //////////////////////////////////////////////////////////// using merge map operator
    // this.form.valueChanges
    // .pipe(
    //   filter( () => this.form.valid ),
    //   mergeMap(changes => this.saveCourse(changes))
    // )
    // .subscribe()

    ////////////////////////////////////////////////// exust map

    this.saveClick$
      .pipe(
        exhaustMap(() => {
          return this.saveCourse(this.form.value);
        }),
      )
      .subscribe({
        next: () => {
          this.close();
        },
      });
  }

  saveCourse(changes) {
    return fromPromise(
      fetch(`/api/courses/${this.course.id}`, {
        method: 'PUT',
        body: JSON.stringify(changes),
        headers: {
          'content-type': 'application/json',
        },
      }),
    );
  }

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CourseDialog>,
    @Inject(MAT_DIALOG_DATA) course: Course,
    private courses: Courses,
  ) {
    this.course = course;

    this.form = fb.group({
      description: [course?.description || '', Validators.required],
      category: [course?.category || '', Validators.required],
      releasedAt: [moment().toDate(), Validators.required],
      longDescription: [course?.longDescription || '', Validators.required],
    });
  }

  save() {
    console.log('clicking');
    // const changes = this.form.value;
    // if Courses.saveCourse doesn't exist yet, implement it in the service.
    // this.courses.saveCourse(this.course.id, changes)
    //   .subscribe({
    //     next: () => { /* handle success if needed */ },
    //     error: () => { /* handle error if needed */ }
    //   });

    // this.dialogRef.close(changes);

    this.saveClick$.next();
  }

  close() {
    this.dialogRef.close();
  }
  ngAfterViewInit(): void {
    // fromEvent(this.saveButton.nativeElement, 'click')
    //   .pipe(exhaustMap(() => this.saveCourse(this.form.value)))
    //   .subscribe();
  }
}
// ...existing code...
