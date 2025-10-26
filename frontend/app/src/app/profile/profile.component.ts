import { Component, inject, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { User } from '../models/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';
import { UserService } from '../services/user.service';
declare var bootstrap: any;

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit, AfterViewInit{
  ngAfterViewInit(): void {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map((tooltipTriggerEl: HTMLElement) => new bootstrap.Tooltip(tooltipTriggerEl));
  }

  ngOnInit(): void {
      let x=localStorage.getItem("loggedIn");
      if(x!=null) this.username=JSON.parse(x);

      this.userService.getUser(this.username).subscribe(data=>{
        this.loggedIn=data
        this.firstname=this.loggedIn.firstname
        this.lastname=this.loggedIn.lastname
        this.address=this.loggedIn.address
        this.email=this.loggedIn.email
        this.phone=this.loggedIn.phone
        this.creditCard=this.loggedIn.creditCard
        this.profileImage=null
        this.message=""
        this.oldPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
        this.messagePass = "";
        this.auth.updateUser(
          (this.loggedIn.type || 'guest') as 'guest' | 'turista' | 'vlasnik' | 'admin',
          data.profileImage
        );
      })
  }
  
  @ViewChild('fileInput') fileInput: any;
  @ViewChild('errorMsg') errorMsg: any;

  username:String=""
  loggedIn:User=new User();
  edit:boolean=false;
  profileImage:File|null=null
  message=""

  firstname:string=""
  lastname:string=""
  address:string=""
  email:string=""
  phone:string=""
  creditCard:string=""
  private userService=inject(UserService)
  private auth=inject(AuthService)

  private scrollToMessage() {
    if (this.errorMsg) {
      this.errorMsg.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  change(){
    this.edit=!this.edit;
  }

  save(){
    this.message=""
    if(this.profileImage!=null){
      const img=new Image();
      const objectUrl=URL.createObjectURL(this.profileImage);
      img.src=objectUrl;

      img.onload = () => {
        const width = img.width;
        const height = img.height;

        if (width < 100 || height < 100 || width > 300 || height > 300) {
          this.message = `Slika mora biti između 100x100 i 300x300 px. Trenutno: ${width}x${height}`;
          setTimeout(()=>{
            this.scrollToMessage()
          },100)
        }
        else{
          this.sendUpdate();
        }
        URL.revokeObjectURL(objectUrl);
      }
    }
    else{
        this.profileImage=null;
        this.sendUpdate();
    }
  }

  sendUpdate(){ 
    // Креирај FormData
    const formData = new FormData();

    // Додај све податке из user објекта
    formData.append('username',this.loggedIn.username);
    formData.append('firstname', this.firstname);
    formData.append('lastname', this.lastname);
    formData.append('address', this.address);
    formData.append('phone', this.phone);
    formData.append('email', this.email);
    formData.append('creditCard', this.creditCard);

    if (this.profileImage) {
      formData.append('profileImage', this.profileImage);
    }

    this.userService.updateUser(formData).subscribe(data => {
      this.message = data.message;
      if(data.message=="Uspešno"){
        if (this.fileInput) {
          this.fileInput.nativeElement.value = "";
        }
        this.edit=!this.edit
        this.ngOnInit();
      }
    });
  }

  cancel(){
    this.edit=!this.edit
    this.ngOnInit()
  }


  selected(event:any){
    const file=event.target.files[0];
    if(file){
      this.profileImage=file;
    }
  }

  oldPassword: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  messagePass: string = "";

  resetForm(){
    this.oldPassword = '';
    this.newPassword = '';
    this.confirmPassword = '';
    this.messagePass=''
  }
  

  changePassword() {
    if(this.oldPassword==this.newPassword){
      this.messagePass="Nova sifra mora biti razlicita od trenutne"
      setTimeout(() => {
          this.messagePass = "";
        }, 3000);
    }
    else if(this.newPassword!=this.confirmPassword){
      this.messagePass="Nova sifra i njena potvrda nisu iste"
      setTimeout(() => {
          this.messagePass = "";
        }, 3000);
    }
    else{
      this.userService.changePass(this.loggedIn.username, this.oldPassword, this.newPassword).subscribe(data=>{
      this.messagePass=data.message;

      if (data.message.includes("uspešno")) {
        this.oldPassword = '';
        this.newPassword = '';
        this.confirmPassword = '';
      }
      setTimeout(() => {
          this.messagePass = "";
        }, 1500);
      })
    }
  }
}
