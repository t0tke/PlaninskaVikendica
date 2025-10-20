import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Message } from '../models/message';
import { Vikendica } from '../models/vikendica';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }

  private httpClient = inject(HttpClient)

  login(u: string, p: string){
    const data={
      username: u,
      password: p
    }
    return this.httpClient.post<User>("http://localhost:4000/users/login", data)
  }

  register(f: FormData){
    return this.httpClient.post<Message>("http://localhost:4000/users/register", f)
  }

  pretrazi(filterMesto:string,filterNaziv:string){
    const data={
      filterMesto: (filterMesto!="" ? filterMesto : null),
      filterNaziv: (filterNaziv!="" ? filterNaziv : null)
    }
    return this.httpClient.post<Vikendica[]>("http://localhost:4000/users/search", data)
  }
}
