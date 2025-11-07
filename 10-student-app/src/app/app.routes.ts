import { Routes } from '@angular/router';
import { StudentList } from './components/students/student-list/student-list';
import { StudentForm } from './components/students/student-form/student-form';
import { StudentDetail } from './components/students/student-detail/student-detail';
import { NotFound } from './components/shared/not-found/not-found';

export const routes: Routes = [
    { path: '', redirectTo: 'students', pathMatch: 'full' },
    { path:'students', component:StudentList,title:'Student List' },
    {   
        path:'students',
        loadComponent: () => import('./components/students/student-list/student-list').then(m => m.StudentList)
    },
    { path:'students/add', component:StudentForm,title:'Student Form' },
    { path:'students/:id', component:StudentDetail,title:'Student Detail' },
    { path:'students/:id/edit', component:StudentForm,title:'Edit Student' },
    { path:'**', component:NotFound,title:'Not Found' }
];
