import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { Driver } from '../models/driver';

@Component({
  selector: 'app-add-driver',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-driver.component.html',
  styleUrl: './add-driver.component.css'
})
export class AddDriverComponent {
  driver : Driver = new Driver();
  constructor(private db: DatabaseService , private router: Router) { }
  
  addDriver(){
    this.db.createDriver(this.driver).subscribe((data) => {
      console.log("Driver added");

      this.router.navigate(['/list-drivers']);
    },
    (error) => {
      this.router.navigate(['/invalid-data']); 
  }
  );
  }
}
