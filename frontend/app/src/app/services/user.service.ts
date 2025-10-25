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
    return this.httpClient.post<Message>("http://localhost:4000/users/profile/changePass",data)
  }

  changePassAdmin(username: string, newPassword: string) {
    const data={
      username:username,
      newPassword:newPassword
    }
    return this.httpClient.post<Message>("http://localhost:4000/users/profile/changePassAdmin",data)
  }

  getNumRegTurists(){
    return this.httpClient.get<number>("http://localhost:4000/users/guest/getNumRegTurists")
  }

  getNumRegOwners(){
    return this.httpClient.get<number>("http://localhost:4000/users/guest/getNumRegOwners")
  }

  getAllActiveUsers(){
    return this.httpClient.get<User[]>("http://localhost:4000/users/getAllActiveUsers")
  }

  deleteUser(username:String){
    const data={username:username}
    return this.httpClient.post<number>("http://localhost:4000/users/deleteUser",data)
  }

  turnOnDeactivated(username:String){
    const data={username:username}
    return this.httpClient.post<number>("http://localhost:4000/users/turnOnDeactivated",data)
  }

  turnOffDeactivated(username:String){
    const data={username:username}
     return this.httpClient.post<number>("http://localhost:4000/users/turnOffDeactivated",data)
  }

  getAllUsersWaitingRegistration(){
    return this.httpClient.get<User[]>("http://localhost:4000/users/getAllUsersWaitingRegistration")
  }

  activateUser(username:String){
    const data={username:username}
    return this.httpClient.post<number>("http://localhost:4000/users/activateUser", data)
  }

  deactivateUser(username:String){
    const data={username:username}
    return this.httpClient.post<number>("http://localhost:4000/users/deactivateUser", data)
  }

}
