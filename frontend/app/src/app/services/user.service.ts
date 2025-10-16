import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Message } from '../models/message';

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
    alert(JSON.stringify(data));
    return this.httpClient.post<User>("http://localhost:4000/users/login", data)
  }

  register(u: User){
    return this.httpClient.post<Message>("http://localhost:4000/users/register", u)
  }
}
