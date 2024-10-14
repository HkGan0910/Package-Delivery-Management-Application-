import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatabaseService } from '../database.service';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(private db : DatabaseService,private authService : AuthService,private router : Router) {}
  
  logout(){
    this.authService.isAllowed = false;
    this.router.navigate(['/login']);
  }
}
