import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { UserService } from '../../services/user.service';
import { User } from '../../models/user';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
declare var bootstrap: any;

@Component({
  selector: 'app-admin-edit-profile',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './admin-edit-profile.component.html',
  styleUrl: './admin-edit-profile.component.css'
})
export class AdminEditProfileComponent implements OnInit{
  ngOnInit(): void {
    const username = this.activatedRouter.snapshot.paramMap.get('username');
    if (username) {
      this.userService.getUser(username).subscribe(data=>{
        this.loggedIn=data
        this.firstname=this.loggedIn.firstname
        this.lastname=this.loggedIn.lastname
        this.address=this.loggedIn.address
        this.email=this.loggedIn.email
        this.phone=this.loggedIn.phone
        this.creditCard=this.loggedIn.creditCard
        this.profileImage=null
        this.message=""
        this.newPassword = ''
        this.confirmPassword = ''
        this.messagePass = ""
      })
    }
  }

  private activatedRouter=inject(ActivatedRoute)
  private userService=inject(UserService)
  loggedIn:User=new User();
  message=''
  edit=false
  profileImage:File|null=null

  firstname:string=""
  lastname:string=""
  address:string=""
  email:string=""
  phone:string=""
  creditCard:string=""

  @ViewChild('fileInput') fileInput: any;
  @ViewChild('errorMsg') errorMsg: any;

  private scrollToMessage() {
    if (this.errorMsg) {
      this.errorMsg.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  change(){
    this.edit=!this.edit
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
    const formData = new FormData();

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

  newPassword: string = '';
  confirmPassword: string = '';
  messagePass: string = "";

  resetForm(){
    this.newPassword = '';
    this.confirmPassword = '';
    this.messagePass = '';
  }
  

  changePassword() {
    this.userService.changePassAdmin(this.loggedIn.username, this.newPassword)
      .subscribe(data => {
        this.messagePass = data.message;

        if (data.message.includes('uspešno')) {
          this.newPassword = '';
          this.confirmPassword = '';
        }

        setTimeout(() => {
            this.messagePass = '';
          }, 3000);
      });
  }

  
}
