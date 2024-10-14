import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { io,Socket } from 'socket.io-client';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  socket: Socket;
  constructor(private db : DatabaseService,private authService : AuthService,private router : Router) {
    this.socket = io();
    this.socket.on('authResult', (data: any) => {
      if(data == true){
        this.authService.isAllowed = true;
        console.log("Login successful");
        this.router.navigate(['/']);
      }else{
        console.log("Login failed");
        this.router.navigate(['/invalid-data']);
      }
    });
   }

  login(){
    this.socket.emit('login', {username: this.username, password: this.password});
  }

  signUp(){
    this.router.navigate(['/sign-up']);
  }


}
