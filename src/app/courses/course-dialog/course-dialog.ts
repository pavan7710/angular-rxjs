import { Component } from '@angular/core';
import { MatFormField, MatInput } from '@angular/material/input'
import {MatDatepickerModule} from '@angular/material/datepicker';
import {MatDialogModule} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';



@Component({
  selector: 'app-course-dialog',
  imports: [ MatDatepickerModule , MatInput , MatDialogModule  , MatFormField , MatFormFieldModule , MatSelect , MatOption],
  templateUrl: './course-dialog.html',
  styleUrl: './course-dialog.scss',
})
export class CourseDialog {

}
