import { Component, inject, OnInit } from '@angular/core';
import { Course as modelCourse } from '../model/course'
import { ActivatedRoute , RouterOutlet } from '@angular/router'
@Component({
  selector: 'app-course',
  imports: [RouterOutlet],
  templateUrl: './course.html',
  styleUrl: './course.scss',
})
export class Course implements OnInit {

    course: modelCourse;
    couponCode : string;
    private route = inject(ActivatedRoute)
    
    constructor(){
        
    }
    
    ngOnInit(): void {
        console.log(this.route.snapshot.data)
        this.course = this.route.snapshot.data['course']
        this.couponCode = this.route.snapshot.queryParamMap.get("couponCode")
    }
}
