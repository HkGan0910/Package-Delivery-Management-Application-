import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  isAllowed = false;
  constructor() { }
  isAuthenticated(){
    return this.isAllowed;
  }
}
