import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Message } from '../models/message';
import { Vikendica } from '../models/vikendica';


@Injectable({
  providedIn: 'root'
})
export class VikendicaService {
  private httpClient = inject(HttpClient)

  dodajVikendicu(formData: FormData) {
    return this.httpClient.post<Message>("http://localhost:4000/vikendica/createVik", formData)
  }

  getVikByVlasnik(username: any) {
    const data={
      username:username
    }
    return this.httpClient.post<Vikendica[]>("http://localhost:4000/vikendica/getVikByVlasnik",data)
  }

  getAllVik() {
    return this.httpClient.get<Vikendica[]>("http://localhost:4000/vikendica/getAllVik")
  }

  deleteVik(_id:String){
    const data={_id:_id}
    return this.httpClient.post<Message>("http://localhost:4000/vikendica/deleteVik",data);
  }

  getVikById(id: string) {
    const data={
      _id:id
    }
    return this.httpClient.post<Vikendica>("http://localhost:4000/vikendica/getVikById",data)
  }

  azurirajVikendicu(formData: FormData) {
    return this.httpClient.post<Message>("http://localhost:4000/vikendica/updateVik", formData)
  }

  addOcena(_id:string,username:string,ocena:number,komentar:string){
    const data={
      _id:_id,
      korisnik:username,
      ocena:ocena,
      komentar:komentar
    }
    return this.httpClient.post<number>("http://localhost:4000/vikendica/addOcena",data)
  }

  dohvatiSveNeblokirane(){
    return this.httpClient.get<Vikendica[]>("http://localhost:4000/vikendica/dohvatiSveNeblokirane")
  }

  blokirajNa48h(_id:String,blokiranaDo:Date){
    const data={_id:_id,blokiranaDo:blokiranaDo}
    return this.httpClient.post<number>("http://localhost:4000/vikendica/blokirajNa48h",data)
  }
}
