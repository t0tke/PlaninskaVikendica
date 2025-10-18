import {Component, inject, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  typeLogged: 'guest' | 'turista' | 'vlasnik' | 'admin' = 'guest';
  profileImage: string = '';
  private sub!: Subscription;
  private router=inject(Router)

  constructor(private auth: AuthService) {}

  ngOnInit() {
    this.sub = this.auth.typeLogged$.subscribe(t => this.typeLogged = t);
    this.auth.profileImage$.subscribe(img => this.profileImage = img);
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }


  logout() {
    localStorage.clear();
    this.auth.updateUser('guest', '');
    this.router.navigate(["/"])

  }

  getHomeRoute(){
    switch (this.typeLogged) {
      case 'turista': return '/turista';
      case 'vlasnik': return '/vlasnik';
      case 'admin': return '/admin';
      default: return '/';
    }
  }
}