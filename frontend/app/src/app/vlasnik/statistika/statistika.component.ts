import { Component, inject, OnInit } from '@angular/core';
import { Rezervacija } from '../../models/rezervacija';
import { Vikendica } from '../../models/vikendica';
import { VikendicaService } from '../../services/vikendica.service';
import { RezervacijaService } from '../../services/rezervacija.service';
import { Chart, registerables } from 'chart.js';
import { FormsModule } from '@angular/forms';
Chart.register(...registerables);

@Component({
  selector: 'app-statistika',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './statistika.component.html',
  styleUrl: './statistika.component.css'
})
export class StatistikaComponent implements OnInit{
  ngOnInit(): void {
        let x=localStorage.getItem('loggedIn')
        if(x!=null) this.username=JSON.parse(x)
        
        this.vikendicaService.getVikByVlasnik(this.username).subscribe(vikendice=>{
          this.vikendice=vikendice
          for (let v of this.vikendice) {
            this.rezervacijaService.dohvatiPrihvaceneRezervacijebyVikendica(v._id!).subscribe(rezervacije=>{
              this.rezervacijePoVikendici[v._id!] = rezervacije;
              if (v._id === this.izabranaVikendicaId) {
                this.nacrtajGrafikoneZa(v._id!);
              }
            })
          }
        })
    }
  
    private rezervacijaService=inject(RezervacijaService)
    private vikendicaService=inject(VikendicaService)
    username:String=""
    vikendice: Vikendica[] = [];
    rezervacijePoVikendici: { [vikendicaId: string]: Rezervacija[] } = {};

    izabranaVikendicaId: string = "";

    nacrtajGrafikoneZa(vikendicaId: string) {
      const rezervacije = this.rezervacijePoVikendici[vikendicaId];
      if (!rezervacije) return;

      const meseci = this.izracunajPoMesecima(rezervacije);
      const [vikend, radni] = this.izracunajVikendVsRadni(rezervacije);

      this.nacrtajBarChart(meseci);
      this.nacrtajPieChart(vikend, radni);
    }

  izracunajPoMesecima(rezervacije: Rezervacija[]): number[] {
    const meseci = Array(12).fill(0);
    for (let r of rezervacije) {
      const start = new Date(r.start);
      const mesec = start.getMonth();
      meseci[mesec]++;
    }
    return meseci;
  }

  izracunajVikendVsRadni(rezervacije: Rezervacija[]): [number, number] {
    let vikend = 0, radni = 0;
    for (let r of rezervacije) {
      const datumKreiranja = new Date(r.datumKreiranja);
      const dan = datumKreiranja.getDay();
      if (dan === 0 || dan === 6) vikend++;
      else radni++;
    }
    return [vikend, radni];
  }

  // --------- Chart.js crtači -----------
  barChart: any;
  pieChart: any;

  nacrtajBarChart(meseci: number[]) {
    if (this.barChart) this.barChart.destroy();
    this.barChart = new Chart('barCanvas', {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','Maj','Jun','Jul','Avg','Sep','Okt','Nov','Dec'],
        datasets: [{ data: meseci, label: 'Broj rezervacija', backgroundColor: '#4CAF50' }]
      },
      options: { responsive: true, plugins: { legend: { display: false } } }
    });
  }

  nacrtajPieChart(vikend: number, radni: number) {
    if (this.pieChart) this.pieChart.destroy();
    this.pieChart = new Chart('pieCanvas', {
      type: 'pie',
      data: {
        labels: ['Vikend', 'Radni dani'],
        datasets: [{ data: [vikend, radni], backgroundColor: ['#2196F3', '#8BC34A'] }]
      },
      options: { responsive: true, plugins: { legend: { position: 'bottom' } } }
    });
  }

  onSelectChange() {
    setTimeout(() => {
    this.nacrtajGrafikoneZa(this.izabranaVikendicaId);
  });
  }

}
