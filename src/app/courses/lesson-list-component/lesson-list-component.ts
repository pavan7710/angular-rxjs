import { Component, OnInit } from '@angular/core';
import { ActivatedRoute , RouterLink } from '@angular/router'
import { LessonSummary } from '../model/lesson-summary';

@Component({
  selector: 'app-lesson-list-component',
  imports: [RouterLink],
  templateUrl: './lesson-list-component.html',
  styleUrl: './lesson-list-component.scss',
})
export class LessonListComponent implements OnInit {


  lessons:LessonSummary[]

  constructor(private route : ActivatedRoute){

  }

  ngOnInit(): void {
    console.log(this.route)
    this.lessons = this.route.snapshot.data["lessonddds"]
  }

}
