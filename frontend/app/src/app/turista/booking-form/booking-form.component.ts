import { Component, ElementRef, inject, Input, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, CurrencyPipe, JsonPipe } from '@angular/common';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Rezervacija } from '../../models/rezervacija';
import { RezervacijaService } from '../../services/rezervacija.service';



@Component({
  selector: 'app-booking-form',
  standalone: true,
  templateUrl: './booking-form.component.html',
  styleUrls: ['./booking-form.component.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatCardModule,
    CurrencyPipe,
    MatTooltipModule 
  ]
})
export class BookingFormComponent implements OnInit {
  @Input() selectedVikendica: any;
  @ViewChild('stepper') stepper!: MatStepper;

  firstFormGroup!: FormGroup;
  secondFormGroup!: FormGroup;
  paymentForm!: FormGroup;

  ukupnaCena = 0;
  errorMessage = '';
  successMessage=""
  messageRezervacije=""
  today=new Date()
  minEndDate=new Date()


  start!: Date;
  end!: Date;
  odrasli: number = 0;
  deca: number = 0;
  user:User=new User();
  username=""
  private userService=inject(UserService)
  private rezervacijaService=inject(RezervacijaService)

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.errorMessage=''
    this.messageRezervacije=''
    this.successMessage=''
    this.firstFormGroup = this.fb.group({
      startDate: ['', Validators.required],
      startTime: ['', [Validators.required,  Validators.pattern('^(1[4-9]|2[0-3]):[0-5][0-9]$')]],
      endDate: ['', Validators.required],
      endTime: ['', [Validators.required, Validators.pattern('^(0[0-9]|10):[0-5][0-9]$')]],
      odrasli: [1, [Validators.required, Validators.min(1)]],
      deca: [0, [Validators.min(0)]]
    });

    this.secondFormGroup = this.fb.group({});
    this.paymentForm = this.fb.group({
      creditCard: ['', [Validators.required, Validators.pattern('^((3(00|01|02|03)|36|38)\\d{12}|5[1-5]\\d{14}|(4539|4556|4916|4532|4929|4485|4716)\\d{12})$')]],
      opis: ['', [Validators.maxLength(500)]]
    });

    let x=localStorage.getItem('loggedIn');
    if(x!=null) this.username=JSON.parse(x)

    this.userService.getUser(this.username).subscribe(data=>{
      this.user=data;
      this.paymentForm.get('creditCard')?.setValue(this.user.creditCard);
    })

  }

  onStartDateChange(event: any) {
    const selectedStart = event.value;
    if (!selectedStart) return;

    this.minEndDate = new Date(selectedStart);
    this.minEndDate.setDate(this.minEndDate.getDate() + 1);

    const currentEnd = this.firstFormGroup.get('endDate')?.value;
    if (currentEnd && new Date(currentEnd) <= selectedStart) {
      this.firstFormGroup.get('endDate')?.reset();
    }
  }

  prenesiPodatke() {
    if (!this.firstFormGroup.valid) return;

    const f = this.firstFormGroup.value;

    const startDate = new Date(f.startDate);
    const endDate = new Date(f.endDate);
    const [startH, startM] = f.startTime.split(':').map(Number);
    const [endH, endM] = f.endTime.split(':').map(Number);
    startDate.setHours(startH, startM, 0);
    endDate.setHours(endH, endM, 0);

    this.start = startDate;
    this.end = endDate;
    this.odrasli = f.odrasli;
    this.deca = f.deca;

    let cenaPoDanu=0;
    const diffDays = Math.ceil((this.end.getTime() - this.start.getTime()) / (1000 * 60 * 60 * 24));
    if((new Date()).getMonth()+1>4 && (new Date()).getMonth()+1<10) cenaPoDanu=this.selectedVikendica.cenovnik.letnjiPeriod
    else cenaPoDanu=this.selectedVikendica.cenovnik.zimskiPeriod
    this.ukupnaCena = diffDays * cenaPoDanu;
  }

  potvrdi() {
    this.errorMessage = '';

    if (this.paymentForm.invalid) {
      this.errorMessage = 'Unesite ispravan broj kartice';
      this.paymentForm.markAllAsTouched();
      return;
    }

    const cardNumber = this.paymentForm.value.creditCard;
    const opis = this.paymentForm.value.opis;
    
    
    let r=new Rezervacija();
    r.start=this.start;
    r.end=this.end
    r.odrasli=this.odrasli
    r.deca=this.deca
    r.opis=opis
    r.turista=this.username
    r.vikendica=this.selectedVikendica._id
    r.vlasnik=this.selectedVikendica.vlasnik
    r.ukupnaCena=this.ukupnaCena

    this.rezervacijaService.rezervisanjeVikendice(r).subscribe(data=>{
      this.messageRezervacije=data.message
      if(this.messageRezervacije!="Uspešno slanje zahteva za rezervaciju"){
        this.errorMessage=this.messageRezervacije
        setTimeout(()=>{
          this.errorMessage=''
        },2000)
        this.firstFormGroup.reset()
        this.stepper.reset();
        this.paymentForm.get('creditCard')?.setValue(this.user.creditCard);
      }
      else {
        this.successMessage=this.messageRezervacije
        this.firstFormGroup.reset()
        this.stepper.reset();
        this.paymentForm.get('creditCard')?.setValue(this.user.creditCard);
        setTimeout(()=>{
          this.successMessage=''
        },3000)
      }

    })
  }

}