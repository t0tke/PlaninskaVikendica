import { Component, inject, OnInit } from '@angular/core';
import { User } from '../models/user';
import { Vikendica } from '../models/vikendica';
import { AuthService } from '../services/auth.service';
import { VlasnikService } from '../services/vlasnik.service';

@Component({
  selector: 'app-vikendice-grid',
  standalone: true,
  imports: [],
  templateUrl: './vikendice-grid.component.html',
  styleUrl: './vikendice-grid.component.css'
})
export class VikendiceGridComponent implements OnInit{

  user:User=new User();
  vikendice: Vikendica[] = [];
  private auth=inject(AuthService)
  private vlasnikService=inject(VlasnikService)

  ngOnInit() {
    const x = localStorage.getItem('user');
    if (x) {
      this.user = JSON.parse(x);
    } else {
      this.user.type = 'guest';
    }

    switch (this.user.type) {
      case 'vlasnik':
        this.ucitajVikendiceVlasnika();
        break;

      case 'turista':
        this.ucitajSveVikendice();
        break;

      case 'guest':
        this.ucitajSveVikendice();
        break;
    }
  }


  ucitajSveVikendice() {
    this.vlasnikService.getAllVik().subscribe(data => {
      this.vikendice = data;
    });
  }

  ucitajVikendiceVlasnika() {
    this.vlasnikService.getVikByVlasnik(this.user.username).subscribe(data => {
      this.vikendice = data;
    });
  }
}
