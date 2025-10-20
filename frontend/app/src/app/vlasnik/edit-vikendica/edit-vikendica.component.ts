import { ChangeDetectorRef, Component, inject, ViewChild } from '@angular/core';
import { Vikendica } from '../../models/vikendica';
import { VikendicaService } from '../../services/vikendica.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit-vikendica',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-vikendica.component.html',
  styleUrl: './edit-vikendica.component.css'
})
export class EditVikendicaComponent {

  ngOnInit(): void {
    const id = this.activatedRouter.snapshot.paramMap.get('id');
    if (id) {
      this.ucitajVikendicu(id);
    }
  }

  @ViewChild('mess') mess: any;
  @ViewChild('slikeInput') slikeInput: any;
  @ViewChild('jsonInput') jsonInput: any;
  private cdr = inject(ChangeDetectorRef)


  vikendica=new Vikendica();
  jsonData: any = null;
  private vikendicaService=inject(VikendicaService)
  private activatedRouter=inject(ActivatedRoute)
  private router=inject(Router)
  message:String=""

  obrisaneSlike: string[] = [];
  noveSlike: File[] = [];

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

  azurirajVikendicu() {
    const formData = new FormData();

    let username;
    let x=localStorage.getItem("loggedIn");
    if(x!=null) username=JSON.parse(x);

    if(this.vikendica._id!=null) formData.append('_id',this.vikendica._id);
    formData.append('naziv', this.vikendica.naziv);
    formData.append('mesto', this.vikendica.mesto);
    formData.append('opis', this.vikendica.opis);
    formData.append('cenaLetnja', this.vikendica.cenovnik.letnjiPeriod?.toString());
    formData.append('cenaZimska', this.vikendica.cenovnik.zimskiPeriod?.toString());
    formData.append('telefon', this.vikendica.telefon);
    formData.append('lat', this.vikendica.koordinate.lat?.toString());
    formData.append('lng', this.vikendica.koordinate.lng?.toString());
    formData.append('obrisaneSlike', JSON.stringify(this.obrisaneSlike));

    for (let file of this.noveSlike) {
      formData.append('noveSlike', file);
    }

    this.vikendicaService.azurirajVikendicu(formData).subscribe(data => {
      this.message = data.message;
      alert(this.message)
      setTimeout(() => {
        this.message = "";
        this.resetForm();
        this.router.navigate(["vlasnik/mojeVikendice"])
      }, 3000);
    });
  }
  

  resetForm() {
    this.noveSlike = [];
    this.slike = [];
    this.previewSlike=[];
    this.obrisaneSlike = [];
    this.jsonData = null;
    this.message=""
    this.slikeInput?.nativeElement && (this.slikeInput.nativeElement.value = '');
    this.jsonInput?.nativeElement && (this.jsonInput.nativeElement.value = '');
    if(this.vikendica._id) this.ucitajVikendicu(this.vikendica._id)
  }

  ucitajVikendicu(id: string) {
    this.vikendicaService.getVikById(id).subscribe(data => {
      this.vikendica = data;
    });
  }

  ukloniSliku(slika: string) {
    if (!this.obrisaneSlike.includes(slika)) {
      this.obrisaneSlike.push(slika);
    }
  }

  daPrikazem(s: string): boolean {
    return !this.obrisaneSlike.includes(s);
  }

  dodajNove(event: any) {
    const files = event.target.files;
    for (let i = 0; i < files.length; i++) {
      this.noveSlike.push(files[i]);
    }
  }

  ukupanBrojSlika(): number {
    const postojece = this.vikendica.galerijaSlika ? this.vikendica.galerijaSlika.filter(s => !this.obrisaneSlike.includes(s)).length : 0;
    const nove = this.noveSlike.length;
    return postojece + nove;
  }

  private scrollToMessage() {
    if (this.mess) {
      this.mess.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}
