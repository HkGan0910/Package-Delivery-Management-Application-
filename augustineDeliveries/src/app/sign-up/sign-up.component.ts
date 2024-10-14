import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.css'
})
export class SignUpComponent {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(private db : DatabaseService,private router:Router) { }

  signUp(){
    this.db.signUp(this.username,this.password,this.confirmPassword).subscribe((data) => {
      console.log("User added");
      this.router.navigate(['/login']);
    });

  }


  login(){
    this.router.navigate(['/login']);
  }


}
