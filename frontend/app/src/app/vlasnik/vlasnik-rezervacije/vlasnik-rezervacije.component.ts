import { Component, inject, OnInit } from '@angular/core';
import { Rezervacija } from '../../models/rezervacija';
import { RezervacijaService } from '../../services/rezervacija.service';
import { DatePipe } from '@angular/common';
import { VikendicaService } from '../../services/vikendica.service';
import { Vikendica } from '../../models/vikendica';
import * as bootstrap from 'bootstrap';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vlasnik-rezervacije',
  standalone: true,
  imports: [DatePipe,FormsModule],
  templateUrl: './vlasnik-rezervacije.component.html',
  styleUrl: './vlasnik-rezervacije.component.css'
})
export class VlasnikRezervacijeComponent implements OnInit{
  ngOnInit(): void {
      let x=localStorage.getItem('loggedIn')
      if(x!=null) this.username=JSON.parse(x)
      this.rezervacijaService.dohvatiNeobradjeneRezervacije(this.username).subscribe(data=>{
        this.rezervacije=data
        this.rezervacije=data
        for(let i=0;i<this.rezervacije.length;i++){
          this.vikendicaService.getVikById(this.rezervacije[i].vikendica).subscribe(data=>{
            this.vikendice[i]=data
          })
        }
      })
  }

  username:String=""
  rezervacije:Rezervacija[]=[]
  vikendice:Vikendica[]=[]
  private rezervacijaService=inject(RezervacijaService)
  private vikendicaService=inject(VikendicaService)
  modalRef:any
  komentarOdbijanja: string = '';
  aktivnaRezervacija: Rezervacija | null = null;
  message=''

  otvoriOdbijModal(r: Rezervacija) {
    this.aktivnaRezervacija = r;
    this.komentarOdbijanja = '';

    const modalEl = document.getElementById('odbijModal');
    this.modalRef = new bootstrap.Modal(modalEl!);
    this.modalRef.show();
  }

  odbij() {
    if(this.aktivnaRezervacija?._id){
      this.rezervacijaService.odbijRezervaciju(this.aktivnaRezervacija._id,this.komentarOdbijanja).subscribe(data=>{
        this.message=data.message
        this.modalRef.hide();
        this.ngOnInit()
      })
    }
  }

  prihvati(r:Rezervacija){
    if(r._id){
      this.rezervacijaService.prihvatiRezervaciju(r._id).subscribe(data=>{
        this.message=data.message
        this.ngOnInit()
      })
    }
  }
}
