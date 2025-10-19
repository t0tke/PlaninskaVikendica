import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private typeLoggedSource = new BehaviorSubject<'guest' | 'turista' | 'vlasnik' | 'admin'>('guest');
  private profileImageSource = new BehaviorSubject<string>('');

  typeLogged$ = this.typeLoggedSource.asObservable();
  profileImage$ = this.profileImageSource.asObservable();

  constructor() {
    const stored = localStorage.getItem('user');
    if (stored) {
      const user = JSON.parse(stored);
      this.typeLoggedSource.next(user.type);
      this.profileImageSource.next(user.profileImage);
    }
  }

  updateUser(type: 'guest' | 'turista' | 'vlasnik' | 'admin', image: string) {
    this.typeLoggedSource.next(type);
    this.profileImageSource.next(image);
  }

  logout() {
    localStorage.clear();
    this.typeLoggedSource.next('guest');
    this.profileImageSource.next('');
  }
}
