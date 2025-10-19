import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { VlasnikComponent } from './vlasnik/vlasnik.component';
import { TuristaComponent } from './turista/turista.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { AdminComponent } from './admin/admin.component';
import { GuestComponent } from './guest/guest.component';
import { ProfileComponent } from './profile/profile.component';
import { VikendiceGridComponent } from './vikendice-grid/vikendice-grid.component';

export const routes: Routes = [
    {path: "", component: VikendiceGridComponent},
    {path: "vlasnik", component: VikendiceGridComponent},
    {path: "turista", component: VikendiceGridComponent},
    {path: "admin", component:AdminComponent},
    {path: "loginAdmin", component: LoginAdminComponent},
    {path: "login",component:LoginComponent},
    {path: "profile", component:ProfileComponent},
    {path:  "vlasnik/mojeVikendice",component:VikendiceGridComponent}
];
