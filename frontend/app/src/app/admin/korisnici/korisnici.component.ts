import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-korisnici',
  standalone: true,
  imports: [],
  templateUrl: './korisnici.component.html',
  styleUrl: './korisnici.component.css'
})
export class KorisniciComponent implements OnInit{
  ngOnInit(): void {
    this.userService.getAllActiveUsers().subscribe(data=>{
      this.korisnici=data
    })
  }

  korisnici:User[]=[]
  private userService=inject(UserService)
  private router=inject(Router)

  urediKorisnika(user:User){
    this.router.navigate(["admin/urediProfil", user.username]);
  }

  aktivirajKorisnika(user:User){
    this.userService.turnOffDeactivated(user.username).subscribe(ok=>{this.ngOnInit()})
  }

  deaktivirajKorisnika(user:User){
    this.userService.turnOnDeactivated(user.username).subscribe(ok=>{this.ngOnInit()})
  }

  obrisiKorisnika(user:User){
    this.userService.deleteUser(user.username).subscribe(ok=>{this.ngOnInit()})
  }


}
