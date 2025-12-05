import { Component, Input } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, RouteConfigLoadEnd, RouteConfigLoadStart, Router } from '@angular/router';
import { LoadingService } from './loading-service'
import { MatProgressSpinnerModule  } from '@angular/material/progress-spinner'
import { AsyncPipe } from '@angular/common'
@Component({
  selector: 'app-loading',
  imports: [ MatProgressSpinnerModule , AsyncPipe ],
  templateUrl: './loading.html',
  styleUrl: './loading.scss',
})
export class Loading {
    @Input()
  routing: boolean = false;

  @Input()
  detectRoutingOngoing = false;

  constructor(
      public loadingService: LoadingService,
      private router: Router) {

  }

  ngOnInit() {

      // if (this.detectRoutingOngoing) {
      //     this.router.events
      //         .subscribe(
      //             event => {
      //                 if (event instanceof NavigationStart
      //                  || event instanceof RouteConfigLoadStart) {
      //                   this.loadingService.loadingOn();
      //                 }
      //                 else if (
      //                     event instanceof NavigationEnd ||
      //                     event instanceof NavigationError ||
      //                       event instanceof NavigationCancel ||
      //                       event instanceof RouteConfigLoadEnd) {
      //                     this.loadingService.loadingOff();

      //                 }

      //             }
      //         );
      // }
  }

}
