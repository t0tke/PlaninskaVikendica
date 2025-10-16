import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { UserService } from '../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { User } from '../models/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private userService = inject(UserService)
  private router = inject(Router)

  username = ""
  password = ""
  message = ""

  user:User=new User();

  login(){
    this.userService.login(this.username, this.password).subscribe(data=>{
      if(data==null){
        this.message="Pogresno korisnicko ime ili lozinka"
      }
      else if(data.type=="turista" && data.active){
        this.router.navigate(['turista'])
      }
      else if(data.type=="vlasnik" && data.active){
        this.router.navigate(["vlasnik"])
      }
      else{
        this.message="Niste aktivirani"
      }
    })
  }

  register(){
    this.userService.register(this.user).subscribe(data=>{
      this.message = data.message
    })
  }
}
