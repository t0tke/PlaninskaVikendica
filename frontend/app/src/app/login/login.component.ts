import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { UserService } from '../services/user.service';
import { Router, RouterLink } from '@angular/router';
import { User } from '../models/user';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  @ViewChild('errorMsgR') errorMsgR?: ElementRef;
  @ViewChild('errorMsg') errorMsg?: ElementRef;
  @ViewChild('fileInput') fileInput: any;


  private userService = inject(UserService)
  private router = inject(Router)

  username = ""
  password = ""
  message = ""
  messageR= ""
  typeCard=""
  profileImage:File|null=null

  regexPassword = new RegExp("^(?=[A-Za-z])(?=.*[A-Z])(?=(?:[^a-z]*[a-z]){3,})(?=.*\\d)(?=.*[!@#$%^&*]).{6,10}$");
  regexDina   = new RegExp("^(3(00|01|02|03)|36|38)\\d{12}$");
  regexMaster = new RegExp("^5[1-5]\\d{14}$");
  regexVisa   = new RegExp("^(4539|4556|4916|4532|4929|4485|4716)\\d{12}$");
  regexCard   = new RegExp("^((3(00|01|02|03)|36|38)\\d{12}|5[1-5]\\d{14}|(4539|4556|4916|4532|4929|4485|4716)\\d{12})$");


  user:User=new User();
  private auth=inject(AuthService)

  login(){
    this.userService.login(this.username, this.password).subscribe(data=>{
      if(data==null || data.type=="admin"){
        this.message="Pogresno korisnicko ime ili lozinka"
        setTimeout(() => {
          this.scrollToMessage();
        }, 100);
      }
      else if (data.type == "turista" && data.active) {
        localStorage.setItem("loggedIn", JSON.stringify(data.username));
        localStorage.setItem('user', JSON.stringify({
          username: data.username,
          type: data.type,
          profileImage: data.profileImage
        }));
        this.router.navigate(["profile"]).then(() => {
          this.auth.updateUser(data.type || 'guest', data.profileImage);
        });
      }

      else if (data.type == "vlasnik" && data.active) {
        localStorage.setItem("loggedIn", JSON.stringify(data.username));
        localStorage.setItem('user', JSON.stringify({
          username: data.username,
          type: data.type,
          profileImage: data.profileImage
        }));
        this.router.navigate(["profile"]).then(() => {
          this.auth.updateUser(data.type || 'guest', data.profileImage);
        });
      }
      else{
        this.message="Niste aktivirani"
        setTimeout(() => {
          this.scrollToMessage();
        }, 100);
      }
    })
  }

  private scrollToMessage() {
    if (this.errorMsgR) {
      this.errorMsgR.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    else if (this.errorMsg) {
      this.errorMsg.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  register(){
    const card = (this.user.creditCard || '').replace(/\s+/g, '');


    if(this.user.password.search(this.regexPassword)==-1) {
      this.messageR="Password: minimalno 6 karaktera, maksimalno 10 karaktera, od toga bar jedno veliko slovo, tri mala slova, jedan broj i jedan specijalni karakter, i mora pocinjati slovom"
      setTimeout(() => {
        this.scrollToMessage();
      }, 100);
    }
    else if(card.search(this.regexCard)==-1){
      this.messageR="Broj kartice je nevalidan"
      setTimeout(() => {
        this.scrollToMessage();
      }, 100);
    }
    else{
        this.messageR=""
        if(this.profileImage!=null){
          const img=new Image();
          const objectUrl=URL.createObjectURL(this.profileImage);
          img.src=objectUrl;

          img.onload = () => {
            const width = img.width;
            const height = img.height;

            if (width < 100 || height < 100 || width > 300 || height > 300) {
              this.messageR = `Slika mora biti između 100x100 i 300x300 px. Trenutno: ${width}x${height}`;
              setTimeout(() => {
                this.scrollToMessage();
              }, 100);
            }
            else{
              this.sendRegistration();
            }
            URL.revokeObjectURL(objectUrl);
          }
        }
        else{
            this.profileImage=null;
            this.sendRegistration();
        }
    }
  }

  sendRegistration(){

    // Креирај FormData
    const formData = new FormData();

    // Додај све податке из user објекта
    formData.append('username', this.user.username);
    formData.append('password', this.user.password);
    formData.append('firstname', this.user.firstname);
    formData.append('lastname', this.user.lastname);
    formData.append('gender', this.user.gender);
    formData.append('address', this.user.address);
    formData.append('phone', this.user.phone);
    formData.append('email', this.user.email);
    formData.append('creditCard', this.user.creditCard);
    formData.append('type', this.user.type);
    formData.append('active', this.user.active.toString());

    if (this.profileImage) {
      formData.append('profileImage', this.profileImage);
    }

    this.userService.register(formData).subscribe(data => {
      this.messageR = data.message;
      if(data.message=="Sačekajte da budete aktivirani"){
        this.user = new User();
        this.profileImage = null;
        this.message=""

        if (this.fileInput) {
          this.fileInput.nativeElement.value = "";
        }

      }
      setTimeout(() => {
        this.scrollToMessage();
      }, 100);
    });
  }

    
  cardType(){
      const card = (this.user.creditCard || '').replace(/\s+/g, '');

      if (this.regexDina.test(this.user.creditCard)) this.typeCard='dina';
      else if (this.regexMaster.test(this.user.creditCard)) this.typeCard='master';
      else if (this.regexVisa.test(this.user.creditCard)) this.typeCard='visa';
      else {this.typeCard=""}
  }

  selected(event:any){
    const file=event.target.files[0];
    if(file){
      this.profileImage=file;
    }
  }
}

