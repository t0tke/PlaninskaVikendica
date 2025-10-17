import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-admin',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login-admin.component.html',
  styleUrl: './login-admin.component.css'
})
export class LoginAdminComponent {

  private userService = inject(UserService)
  private router = inject(Router)

  username = ""
  password = ""
  message = ""

  user:User=new User();

  login(){
    this.userService.login(this.username, this.password).subscribe(data=>{
      if(data!=null && data.type=="admin"){
        this.router.navigate(['admin'])
      }
      else{
        this.message="Pogresno korisnicko ime ili lozinka"
      }
    })
  }
}
