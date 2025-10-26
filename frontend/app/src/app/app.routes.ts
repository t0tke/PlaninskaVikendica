import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { VlasnikComponent } from './vlasnik/vlasnik.component';
import { TuristaComponent } from './turista/turista.component';
import { LoginAdminComponent } from './login-admin/login-admin.component';
import { AdminComponent } from './admin/admin.component';
import { GuestComponent } from './guest/guest.component';
import { ProfileComponent } from './profile/profile.component';
import { VikendiceGridComponent } from './vikendice-grid/vikendice-grid.component';
import { CreateVikendicaComponent } from './vlasnik/create-vikendica/create-vikendica.component';
import { EditVikendicaComponent } from './vlasnik/edit-vikendica/edit-vikendica.component';
import { DetaljiPageComponent } from './turista/detalji-page/detalji-page.component';
import { TuristaRezervacijeComponent } from './turista/turista-rezervacije/turista-rezervacije.component';
import { VlasnikRezervacijeComponent } from './vlasnik/vlasnik-rezervacije/vlasnik-rezervacije.component';
import { KorisniciComponent } from './admin/korisnici/korisnici.component';
import { AdminEditProfileComponent } from './admin/admin-edit-profile/admin-edit-profile.component';
import { ZahteviComponent } from './admin/zahtevi/zahtevi.component';
import { VikendiceAdminComponent } from './admin/vikendice-admin/vikendice-admin.component';
import { StatistikaComponent } from './vlasnik/statistika/statistika.component';
import { KalendarComponent } from './vlasnik/kalendar/kalendar.component';

export const routes: Routes = [
    {path: "", component: VikendiceGridComponent},
    {path: "vlasnik", component: VikendiceGridComponent},
    {path: "turista", component: VikendiceGridComponent},
    {path: "admin", component:KorisniciComponent},
    {path: "loginAdmin", component: LoginAdminComponent},
    {path: "login",component:LoginComponent},
    {path: "profile", component:ProfileComponent},
    {path:  "vlasnik/mojeVikendice",component:VikendiceGridComponent},
    {path: "turista/vikendice",component:VikendiceGridComponent},
    {path: "vlasnik/dodajVikendicu",component: CreateVikendicaComponent},
    {path: 'vlasnik/urediVikendicu/:id',component: EditVikendicaComponent},
    {path: 'turista/detalji/:id',component: DetaljiPageComponent},
    {path: 'turista/mojeRezervacije',component: TuristaRezervacijeComponent },
    {path: 'vlasnik/vikendice',component: VikendiceGridComponent },
    {path: 'vlasnik/rezervacije',component: VlasnikRezervacijeComponent },
    {path: 'vlasnik/statistika',component: StatistikaComponent },
    {path: 'admin/urediProfil/:username',component: AdminEditProfileComponent},
    {path: 'admin/zahtevi',component:ZahteviComponent},
    {path: 'admin/vikendice',component:VikendiceAdminComponent},
    { path: 'vlasnik/kalendar', component: KalendarComponent }

];
