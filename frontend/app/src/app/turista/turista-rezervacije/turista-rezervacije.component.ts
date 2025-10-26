import { Component, inject, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { Rezervacija } from '../../models/rezervacija';
import { Vikendica } from '../../models/vikendica';
import { RezervacijaService } from '../../services/rezervacija.service';
import { VikendicaService } from '../../services/vikendica.service';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as bootstrap from 'bootstrap'; 


@Component({
  selector: 'app-turista-rezervacije',
  standalone: true,
  imports: [DatePipe,FormsModule,CommonModule],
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

      this.rezervacijaService.getFinishedRezervation(this.username).subscribe(data=>{
        this.arhiva=data.sort(
          (a, b) => new Date(b.end).getTime() - new Date(a.end).getTime()
        );
        for(let i=0;i<this.arhiva.length;i++){
          this.vikendicaService.getVikById(this.arhiva[i].vikendica).subscribe(data=>{
            this.vikendiceArhiva[i]=data
          })
        }
      })

      this.rezervacijaService.dohvatiMojeOdbijeneRezervacije(this.username).subscribe(data=>{
        this.odbijeneRezervacije=data.sort(
          (a, b) => new Date(b.end).getTime() - new Date(a.end).getTime()
        );
        for(let i=0;i<this.odbijeneRezervacije.length;i++){
          this.vikendicaService.getVikById(this.odbijeneRezervacije[i].vikendica).subscribe(data=>{
            this.vikendiceZaOdbijene[i]=data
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
  arhiva:Rezervacija[]=[]
  vikendiceArhiva:Vikendica[]=[]
  trenutnaOcena=0
  komentar=''
  aktivnaRezervacija?:Rezervacija;

  odbijeneRezervacije:Rezervacija[]=[]
  vikendiceZaOdbijene:Vikendica[]=[]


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


  otvoriModal(r: Rezervacija) {
    this.aktivnaRezervacija = r; 
    this.trenutnaOcena = 0;      
    this.komentar = '';   

    const modalEl = document.getElementById('oceniModal');
    if (modalEl) {
      const modal = new bootstrap.Modal(modalEl);
      modal.show();               
    }
  }

  postaviOcenu(n: number) {
    this.trenutnaOcena = n;
  }

  potvrdiOcenu(){
    if(this.aktivnaRezervacija?._id){
      this.rezervacijaService.addOcena(this.aktivnaRezervacija?._id,this.username,this.trenutnaOcena,this.komentar).subscribe(data=>{
      this.vikendicaService.addOcena(
            this.aktivnaRezervacija?.vikendica!,
            this.username,
            this.trenutnaOcena,
            this.komentar
          ).subscribe(data => {
            const modalEl = document.getElementById('oceniModal');
            const modal = bootstrap.Modal.getInstance(modalEl!);
            modal?.hide();
            this.ngOnInit()
          });}
        )
    }
  }
}
