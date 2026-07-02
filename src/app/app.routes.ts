import { Routes } from '@angular/router';
import { Login } from './login/login';
import { About } from './about/about';
import { PageNotFound } from './page-not-found/page-not-found';
import { Angularcore } from './core/angularcore/angularcore';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'about',
    loadComponent: () => import('./about/about').then((c) => c.About),
  },
  {
    path: 'courses',
    loadChildren: () => import('./courses/courses.routes').then((c) => c.coursesRoutes),
  },

  {
    path: 'angularcore',
    component: Angularcore,
  },

  {
    path: '**',
    component: PageNotFound,
  },
];
