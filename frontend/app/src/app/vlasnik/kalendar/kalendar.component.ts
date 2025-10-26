import { Component, inject, OnInit } from '@angular/core';
import { CalendarOptions, EventClickArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { RezervacijaService } from '../../services/rezervacija.service';
import { Rezervacija } from '../../models/rezervacija';
import { VikendicaService } from '../../services/vikendica.service';
import { Vikendica } from '../../models/vikendica';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { FullCalendarModule } from '@fullcalendar/angular';

@Component({
  selector: 'app-kalendar',
  standalone: true,
  templateUrl: './kalendar.component.html',
  imports:[FormsModule,DatePipe, FullCalendarModule],
  styleUrl: './kalendar.component.css'
})
export class KalendarComponent implements OnInit {
  rezervacije: Rezervacija[] = [];
  vikendice: Vikendica[] = [];
  selectedRez: Rezervacija | null = null;
  komentar: string = '';
  showModal = false;
  private rezervacijaService=inject(RezervacijaService)
  private vikendicaService=inject(VikendicaService)

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    eventOverlap: false,
    displayEventTime: false,
    eventClick: this.handleEventClick.bind(this),
    events: []
  };

  ngOnInit(): void {
    
    let username;
    let x=localStorage.getItem('loggedIn')
    if(x!=null) username=JSON.parse(x)

    this.rezervacijaService.dohvatiMojeRezervacije(username).subscribe(rez => {
      this.rezervacije = this.rezervacije = rez.filter(r => r.status === 'prihvacena' || r.status === 'naCekanju');

      this.vikendicaService.getAllVik().subscribe(vik => {
        this.vikendice = vik;

        const events = this.rezervacije.map(r => {
          const vik = this.vikendice.find(v => v._id === r.vikendica);
          return {
            id: r._id,
            title: vik ? vik.naziv : 'Nepoznata vikendica',
            start: r.start,
            end: r.end,
            color:
              r.status === 'prihvacena'
                ? '#69b96f'
                : '#f4c542'
          };
        });

        this.calendarOptions.events = events;
      });
    });
  }

  handleEventClick(arg: EventClickArg) {
    this.selectedRez = this.rezervacije.find(r => r._id === arg.event.id) || null;
    this.showModal = true;
  }

  potvrdi() {
    if (!this.selectedRez) return;
    this.rezervacijaService.prihvatiRezervaciju(this.selectedRez._id!.toString()).subscribe(() => {
      this.showModal = false;
      window.location.reload();
    });
  }

  odbij() {
    if (!this.selectedRez || !this.komentar.trim()) return;
    this.rezervacijaService.odbijRezervaciju(this.selectedRez._id!.toString(), this.komentar).subscribe(() => {
      this.showModal = false;
      window.location.reload();
    });
  }
}
