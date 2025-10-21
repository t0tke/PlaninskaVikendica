import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Message } from '../models/message';
import { Rezervacija } from '../models/rezervacija';

@Injectable({
  providedIn: 'root'
})
export class RezervacijaService {

  constructor() { }

  private httpClient = inject(HttpClient)

  rezervisanjeVikendice(r:Rezervacija){
    return this.httpClient.post<Message>("http://localhost:4000/rezervacija", r)
  }

  dohvatiMojeAktuelneRez(turista:String){
    const data={turista:turista}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/dohvatiMojeAktuelneRez", data)
  }

  dohvatiNeobradjeneRezervacije(vlasnik:String){
    const data={vlasnikUsername:vlasnik}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/dohvatiNeobradjeneRezervacije", data)
  }

  prihvatiRezervaciju(id:String){
    const data={_id:id}
    return this.httpClient.post<Message>("http://localhost:4000/rezervacija/prihvati", data)
  }

  odbijRezervaciju(id:String,odbijenica:String){
    const data={_id:id, odbijenica:odbijenica}
    return this.httpClient.post<Message>("http://localhost:4000/rezervacija/odbij", data)
  }

  otkaziRezervaciju(id:String){
    const data={_id:id}
    return this.httpClient.post<Message>("http://localhost:4000/rezervacija/otkazi", data)
  }


}
