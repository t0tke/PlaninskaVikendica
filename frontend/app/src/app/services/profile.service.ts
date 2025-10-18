import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { User } from '../models/user';
import { Message } from '../models/message';

@Injectable({
  providedIn: 'root'
})
export class ProfileService {

  constructor() { }

  private httpClient = inject(HttpClient)

  getUser(username:String){
    const data={
      username:username
    }
    return this.httpClient.post<User>("http://localhost:4000/users/profile/getUser",data)
  }

  updateUser(user:FormData){
    return this.httpClient.post<Message>(
      'http://localhost:4000/users/profile/updateUser',
      user
    );
  }

  changePass(username: string, oldPassword: string, newPassword: string) {
    const data={
      username:username,
      oldPassword:oldPassword,
      newPassword:newPassword
    }
    alert(JSON.stringify(data))
    return this.httpClient.post<Message>("http://localhost:4000/users/profile/changePass",data)
  }
}
