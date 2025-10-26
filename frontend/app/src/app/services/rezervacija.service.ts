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

  dohvatiMojeOdbijeneRezervacije(turista:String){
    const data={turista:turista}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/dohvatiMojeOdbijeneRezervacije",data)
  }

  dohvatiNeobradjeneRezervacije(vlasnik:String){
    const data={vlasnikUsername:vlasnik}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/dohvatiNeobradjeneRezervacije", data)
  }

  dohvatiMojeRezervacije(vlasnik:String){
    const data={vlasnikUsername:vlasnik}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/dohvatiMojeRezervacije", data)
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

  getRezervationLast24h(){
    return this.httpClient.get<Rezervacija[]>("http://localhost:4000/rezervacija/getRezervationLast24h")
  }

  getRezervationLast7d(){
    return this.httpClient.get<Rezervacija[]>("http://localhost:4000/rezervacija/getRezervationLast7d")
  }

  getRezervationLast30d(){
    return this.httpClient.get<Rezervacija[]>("http://localhost:4000/rezervacija/getRezervationLast30d")
  }

  getFinishedRezervation(username:String){
    const data={turista:username}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/getFinishedRezervation",data)
  }

  addOcena(_id:string,username:string,ocena:number,komentar:string){
    const data={
      _id:_id,
      korisnik:username,
      ocena:ocena,
      komentar:komentar
    }
    return this.httpClient.post<number>("http://localhost:4000/rezervacija/addOcena",data)
  }

  dohvatiPrihvaceneRezervacijebyVikendica(_id:String){
    const data={_id:_id}
    return this.httpClient.post<Rezervacija[]>("http://localhost:4000/rezervacija/dohvatiPrihvaceneRezervacijebyVikendica",data)
  }


}
