import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-zahtevi',
  standalone: true,
  imports: [],
  templateUrl: './zahtevi.component.html',
  styleUrl: './zahtevi.component.css'
})
export class ZahteviComponent implements OnInit{
    ngOnInit(): void {
      this.userService.getAllUsersWaitingRegistration().subscribe(data=>{
        this.korisnici=data
      })
    }
  
    korisnici:User[]=[]
    private userService=inject(UserService)
    private router=inject(Router)

    odbijKorisnika(user:User){
      this.userService.deactivateUser(user.username).subscribe(data=>{this.ngOnInit()})
    }

    prihvatiKorisnika(user:User){
      this.userService.activateUser(user.username).subscribe(data=>{this.ngOnInit()})
    }
  
}
