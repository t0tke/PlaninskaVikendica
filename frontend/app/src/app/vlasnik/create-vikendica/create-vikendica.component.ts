import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { Vikendica } from '../../models/vikendica';
import { FormsModule } from '@angular/forms';
import { VikendicaService } from '../../services/vikendica.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-vikendica',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './create-vikendica.component.html',
  styleUrl: './create-vikendica.component.css'
})
export class CreateVikendicaComponent implements OnInit{

  ngOnInit(): void {
      this.resetForm();
  }

  @ViewChild('mess') mess: any;
  @ViewChild('slikeInput') slikeInput: any;
  @ViewChild('jsonInput') jsonInput: any;


  vikendica=new Vikendica();
  jsonData: any = null;
  private vikendicaService=inject(VikendicaService)
  message:String=""

  slike: File[] = [];
  previewSlike: string[] = [];

  onFileChange(event: any) {
    const files = event.target.files as FileList;
    this.slike = Array.from(files);
    this.previewSlike = [];

    for (let file of this.slike) {
      const reader = new FileReader();
      reader.onload = (e: any) => this.previewSlike.push(e.target.result);
      reader.readAsDataURL(file);
    }
  }

  onJsonUpload(event: any) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e: any) => {
      try {
        const data = JSON.parse(e.target.result);

        // popunjavanje forme iz JSON fajla
        this.vikendica.naziv = data.naziv;
        this.vikendica.mesto = data.mesto;
        this.vikendica.opis = data.opis;
        this.vikendica.cenovnik.letnjiPeriod = data.cenaLetnja;
        this.vikendica.cenovnik.zimskiPeriod = data.cenaZimska;
        this.vikendica.telefon = data.telefon;
        this.vikendica.koordinate.lat = data.lat;
        this.vikendica.koordinate.lng = data.lng;

      } catch (err) {
        alert('Greška: JSON fajl nije validan.');
      }
    };
    reader.readAsText(file);
  }

  dodajVikendicu() {
    const formData = new FormData();

    let username;
    let x=localStorage.getItem("loggedIn");
    if(x!=null) username=JSON.parse(x);

    if(username!=null) formData.append('vlasnik',username);
    formData.append('naziv', this.vikendica.naziv);
    formData.append('mesto', this.vikendica.mesto);
    formData.append('opis', this.vikendica.opis);
    formData.append('cenaLetnja', this.vikendica.cenovnik.letnjiPeriod?.toString());
    formData.append('cenaZimska', this.vikendica.cenovnik.zimskiPeriod?.toString());
    formData.append('telefon', this.vikendica.telefon);
    formData.append('lat', this.vikendica.koordinate.lat?.toString());
    formData.append('lng', this.vikendica.koordinate.lng?.toString());

    for (let file of this.slike) {
      formData.append('images', file);
    }
    
    this.vikendicaService.dodajVikendicu(formData).subscribe(data=>{
      this.resetForm()
      this.message=data.message
      setTimeout(()=>{
        this.message=""
      },3000)
    })
  }
  

  resetForm() {
    this.vikendica.naziv = ""
    this.vikendica.mesto = ""
    this.vikendica.opis = ""
    this.vikendica.cenovnik.letnjiPeriod = 0
    this.vikendica.cenovnik.zimskiPeriod = 0
    this.vikendica.telefon = ""
    this.vikendica.koordinate.lat = 0
    this.vikendica.koordinate.lng = 0
    this.slike = [];
    this.previewSlike=[];
    this.jsonData = null;
    this.message=""
    this.slikeInput?.nativeElement && (this.slikeInput.nativeElement.value = '');
    this.jsonInput?.nativeElement && (this.jsonInput.nativeElement.value = '');
  }

  private scrollToMessage() {
    if (this.mess) {
      this.mess.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}
