import { Routes } from '@angular/router';
import { Login } from './login/login';
import { About } from './about/about';
import { Course } from './course/course'
import { PageNotFound } from './page-not-found/page-not-found';


export const routes: Routes = [
    {
        path : "",
        redirectTo : "/login", 
        pathMatch : "full"
    },
    {
        path : "login",
        component : Login
    },
    {
        path : "about",
        // loadChildren : () => import('./about/about').then(m => m.About)

        loadComponent : () => import('./about/about').then(c =>c.About)
    },
    {
        path : "courses",
        // loadChildren: () => import('./course/course').then(m => m.Course)

        loadComponent : () => import('./course/course').then(c => c.Course)
    },
    {
        path : "**",
        component : PageNotFound
    }
];
