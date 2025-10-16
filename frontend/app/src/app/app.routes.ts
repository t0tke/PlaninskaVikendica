import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { BooksComponent } from './books/books.component';
import { VlasnikComponent } from './vlasnik/vlasnik.component';
import { TuristaComponent } from './turista/turista.component';

export const routes: Routes = [
    {path: "", component: LoginComponent},
    {path: "vlasnik", component: VlasnikComponent},
    {path: "turista", component: TuristaComponent},
    {path: "loginAdmin", component: LoginComponent},
];
