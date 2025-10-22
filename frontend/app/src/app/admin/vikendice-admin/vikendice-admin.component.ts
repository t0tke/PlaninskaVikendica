import { Component, inject, OnInit } from '@angular/core';
import { Vikendica } from '../../models/vikendica';
import { VikendicaService } from '../../services/vikendica.service';

@Component({
  selector: 'app-vikendice-admin',
  standalone: true,
  imports: [],
  templateUrl: './vikendice-admin.component.html',
  styleUrl: './vikendice-admin.component.css'
})
export class VikendiceAdminComponent implements OnInit{

  ngOnInit(): void {
      this.vikendicaService.dohvatiSveNeblokirane().subscribe(vikendice=>{
        this.vikendice=vikendice
      })
  }

  vikendice:Vikendica[]=[]
  private vikendicaService=inject(VikendicaService)


  getProsecnaOcena(v: Vikendica) {
    if (!v.ocene || v.ocene.length === 0) return 0;
    const zbir = v.ocene.reduce((sum: number, o: any) => sum + o.ocena, 0);
    return zbir / v.ocene.length;
  }

  isSlabaVikendica(v: Vikendica) {
    if (!v.ocene || v.ocene.length < 3) return false;
    const poslednjeTri = v.ocene.slice(-3); 
    return poslednjeTri.every((o: any) => o.ocena < 2);
  }

  blokirajVikendicu(v: Vikendica) {
    const blokiranaDo = new Date(Date.now() + 48 * 60 * 60 * 1000); 
    if(v._id){
      this.vikendicaService.blokirajNa48h(v._id,blokiranaDo).subscribe(data=>{
        this.ngOnInit();
      })
    }
  }
}
