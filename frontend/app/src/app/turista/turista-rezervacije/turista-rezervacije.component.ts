import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { Rezervacija } from '../../models/rezervacija';
import { Vikendica } from '../../models/vikendica';
import { RezervacijaService } from '../../services/rezervacija.service';
import { VikendicaService } from '../../services/vikendica.service';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-turista-rezervacije',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './turista-rezervacije.component.html',
  styleUrl: './turista-rezervacije.component.css'
})
export class TuristaRezervacijeComponent implements OnInit{
  ngOnInit(): void {
      let x=localStorage.getItem('loggedIn');
      if(x!=null) this.username=JSON.parse(x);

      this.rezervacijaService.dohvatiMojeAktuelneRez(this.username).subscribe(data=>{
        this.rezervacije=data
        for(let i=0;i<this.rezervacije.length;i++){
          this.vikendicaService.getVikById(this.rezervacije[i].vikendica).subscribe(data=>{
            this.vikendice[i]=data
          })
        }
      })


  }

  username:string=''
  rezervacije:Rezervacija[]=[]
  vikendice:Vikendica[]=[]
  private rezervacijaService=inject(RezervacijaService)
  private vikendicaService=inject(VikendicaService)
  message=''

  canCancel(start:Date){
    const today = new Date();
    const diffMs = new Date(start).getTime() - today.getTime();
    const oneDayMs = 24 * 60 * 60 * 1000;
    return diffMs >= oneDayMs;
  }

  otkazi(r:Rezervacija){
    if(r._id){
    this.rezervacijaService.otkaziRezervaciju(r._id).subscribe(data=>{
      this.message=data.message
      this.ngOnInit()
    })
    }
  }
}
