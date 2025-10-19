import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Message } from '../models/message';
import { Vikendica } from '../models/vikendica';

@Injectable({
  providedIn: 'root'
})
export class VlasnikService {
  private httpClient = inject(HttpClient)

  dodajVikendicu(formData: FormData) {
    return this.httpClient.post<Message>("http://localhost:4000/vlasnik/createVik", formData)
  }

  getVikByVlasnik(username: any) {
    const data={
      username:username
    }
    alert(JSON.stringify(data))
    return this.httpClient.post<Vikendica[]>("http://localhost:4000/vlasnik/getVikByVlasnik",data)
  }

  getAllVik() {
    return this.httpClient.get<Vikendica[]>("http://localhost:4000/vlasnik/getAllVik")
  }
}
