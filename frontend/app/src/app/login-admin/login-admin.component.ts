import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user';
import { UserService } from '../services/user.service';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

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
  private auth=inject(AuthService)
  @ViewChild('errorMsg') errorMsg?: ElementRef;
  

  username = ""
  password = ""
  message = ""

  user:User=new User();

  login(){
    this.userService.login(this.username, this.password).subscribe(data=>{
      if(data!=null && data.type=="admin"){
        localStorage.setItem("loggedIn", JSON.stringify(data.username));
        localStorage.setItem('user', JSON.stringify({
            username: data.username,
            type: data.type,
            profileImage: data.profileImage
        }));
        this.router.navigate(['admin']).then(() => {
          this.auth.updateUser(data.type || 'guest', data.profileImage);
        });
      }
      else{
        this.message="Pogresno korisnicko ime ili lozinka"
        setTimeout(() => {
          this.scrollToMessage();
        }, 100);
      }
    })
  }

  private scrollToMessage() {
    if (this.errorMsg) {
      this.errorMsg.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
}

