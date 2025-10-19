import { Component } from '@angular/core';
import { CreateVikendicaComponent } from './create-vikendica/create-vikendica.component';

@Component({
  selector: 'app-vlasnik',
  standalone: true,
  imports: [CreateVikendicaComponent],
  templateUrl: './vlasnik.component.html',
  styleUrl: './vlasnik.component.css'
})
export class VlasnikComponent {

}
