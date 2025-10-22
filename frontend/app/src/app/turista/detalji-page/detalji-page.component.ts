import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Vikendica } from '../../models/vikendica';
import { VikendicaService } from '../../services/vikendica.service';
import * as L from 'leaflet';
import { BookingFormComponent } from '../booking-form/booking-form.component';
import { CommonModule } from '@angular/common';
  

const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

(L.Marker.prototype as any).options.icon = DefaultIcon;

@Component({
  selector: 'app-detalji-page',
  standalone: true,
  imports: [BookingFormComponent,CommonModule],
  templateUrl: './detalji-page.component.html',
  styleUrl: './detalji-page.component.css'
})
export class DetaljiPageComponent implements OnInit{
  ngOnInit(): void {
    const id = this.activatedRouter.snapshot.paramMap.get('id');
    if (id) {
      this.vikendicaService.getVikById(id).subscribe(data=>{
        this.vikendica=data
        this.initMap()
        this.showBooking=false
      })
    }
  }

  private activatedRouter=inject(ActivatedRoute)
  vikendica:Vikendica=new Vikendica()
  private vikendicaService=inject(VikendicaService)
  showBooking=false

  initMap() {
    if (!this.vikendica.koordinate) return;

    const { lat, lng } = this.vikendica.koordinate;
    const map = L.map('map').setView([lat, lng], 13);

    // Dodaj OpenStreetMap sloj
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    // Marker
    L.marker([lat, lng])
      .addTo(map)
      .bindPopup(`<b>${this.vikendica.naziv}</b><br>${this.vikendica.mesto}`)
      .openPopup();
  }

  canDisable(){
    const today=new Date()
    if(!this.vikendica.blokiranaDo) return false;
    return new Date(this.vikendica.blokiranaDo).getTime()>today.getTime()
  }

}
