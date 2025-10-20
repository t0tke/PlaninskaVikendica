import { Component, inject, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Vikendica } from '../models/vikendica';
import { AuthService } from '../services/auth.service';
import { VlasnikService } from '../services/vlasnik.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { CommonModule } from '@angular/common';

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
        break;
    }
  }

  user:User=new User();
  vikendice: Vikendica[] = [];
  message=""
  private auth=inject(AuthService)
  private vlasnikService=inject(VlasnikService)
  private router = inject(Router);
  private userService=inject(UserService)
  filterNaziv=""
  filterMesto=""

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
      this.vlasnikService.deleteVik(v._id).subscribe(data=>{
      this.message=data.message
      this.ngOnInit()
    })
    }
  }

  ucitajSveVikendice() {
    this.vlasnikService.getAllVik().subscribe(data => {
      this.vikendice = data;
      this.azurirajPaginaciju(); 
    });
  }

  ucitajVikendiceVlasnika() {
    this.vlasnikService.getVikByVlasnik(this.user.username).subscribe(data => {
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

}
