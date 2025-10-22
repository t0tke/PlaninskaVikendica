import { Component, inject, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Vikendica } from '../models/vikendica';
import { AuthService } from '../services/auth.service';
import { VikendicaService } from '../services/vikendica.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';
import { RezervacijaService } from '../services/rezervacija.service';

@Component({
  selector: 'app-vikendice-grid',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './vikendice-grid.component.html',
  styleUrl: './vikendice-grid.component.css'
})
export class VikendiceGridComponent implements OnInit{
  ngOnInit() {
    const x = localStorage.getItem('user');
    if (x) {
      this.user = JSON.parse(x);
    } else {
      this.user.type = 'guest';
    }

    switch (this.user.type) {
      case 'vlasnik':
        this.ucitajVikendiceVlasnika();
        break;

      case 'turista':
        this.ucitajSveVikendice();
        break;

      case 'guest':
        this.ucitajSveVikendice();
        this.userService.getNumRegTurists().subscribe(data=>this.ukupnoTurista=data)
        this.userService.getNumRegOwners().subscribe(data=>this.ukupnoVlasnika=data)
        this.rezervacijaService.getRezervationLast24h().subscribe(data=>this.rezervacije24h=data.length)
        this.rezervacijaService.getRezervationLast7d().subscribe(data=>this.rezervacije7dana=data.length)
        this.rezervacijaService.getRezervationLast30d().subscribe(data=>this.rezervacije30dana=data.length)
        break;
    }
  }

  user:User=new User();
  vikendice: Vikendica[] = [];
  message=""
  private auth=inject(AuthService)
  private vikendicaService=inject(VikendicaService)
  private router = inject(Router);
  private userService=inject(UserService)
  private rezervacijaService=inject(RezervacijaService)
  filterNaziv=""
  filterMesto=""
  ukupnoTurista=0
  ukupnoVikendica=0
  ukupnoVlasnika=0
  rezervacije24h=0
  rezervacije7dana=0
  rezervacije30dana=0


  dodajNovu(){
    this.router.navigate(["vlasnik/dodajVikendicu"])
  }

  pretrazi(){
    this.userService.pretrazi(this.filterMesto,this.filterNaziv).subscribe(data=>{
      this.vikendice=data
    })
  }

  sortiraj(polje: 'naziv' | 'mesto', rastuce: boolean) {
    this.vikendice.sort((a, b) => {
      const valA = a[polje].toLowerCase();
      const valB = b[polje].toLowerCase();

      if (valA < valB) return rastuce ? -1 : 1;
      if (valA > valB) return rastuce ? 1 : -1;
      return 0;
    });

    this.vikendice = [...this.vikendice];
  }

  uredi(v:Vikendica){
    this.router.navigate(["/vlasnik/urediVikendicu", v._id]);
  }

  obrisi(v:Vikendica){
    if(v._id){
      this.vikendicaService.deleteVik(v._id).subscribe(data=>{
      this.message=data.message
      this.ngOnInit()
    })
    }
  }

  ucitajSveVikendice() {
    this.vikendicaService.getAllVik().subscribe(data => {
      this.vikendice = data;
      this.azurirajPaginaciju(); 
      this.ukupnoVikendica=this.vikendice.length
    });
  }

  ucitajVikendiceVlasnika() {
    this.vikendicaService.getVikByVlasnik(this.user.username).subscribe(data => {
      this.vikendice = data;
      this.azurirajPaginaciju();
    });
  }

  vikendicePoStrani = 16;
  trenutnaStrana = 1;
  ukupnoStrana = 1;
  Array=Array;

  get prikazaneVikendice() {
    const start = (this.trenutnaStrana - 1) * this.vikendicePoStrani;
    return this.vikendice.slice(start, start + this.vikendicePoStrani);
  }

  azurirajPaginaciju() {
    this.ukupnoStrana = Math.ceil(this.vikendice.length / this.vikendicePoStrani);
  }

  promeniStranu(nova: number) {
    if (nova >= 1 && nova <= this.ukupnoStrana) {
      this.trenutnaStrana = nova;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  range(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i);
  }

  odrediCenu(v:Vikendica):number{
    if((new Date).getMonth()+1>=4 && (new Date).getMonth()+1<=9) return v.cenovnik.letnjiPeriod
    else return v.cenovnik.zimskiPeriod
  }

  detalji(v:Vikendica){
    this.router.navigate(["/turista/detalji", v._id]);
  }

  getProsecnaOcena(v: any): number {
    if (!v.ocene || v.ocene.length === 0) return 0;
    const zbir = v.ocene.reduce((sum: number, o: any) => sum + o.ocena, 0);
    return zbir / v.ocene.length;
  }


}
