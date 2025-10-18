import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { VlasnikComponent } from './vlasnik/vlasnik.component';
import { TuristaComponent } from './turista/turista.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { AdminComponent } from './admin/admin.component';
import { GuestComponent } from './guest/guest.component';

export const routes: Routes = [
    {path: "", component: LoginComponent},
    {path: "vlasnik", component: VlasnikComponent},
    {path: "turista", component: TuristaComponent},
    {path: "admin", component:AdminComponent},
    {path: "loginAdmin", component: LoginAdminComponent},
    {path: "guest",component:GuestComponent}
];
