import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { Driver } from '../models/driver';


@Component({
  selector: 'app-update-driver',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-driver.component.html',
  styleUrl: './update-driver.component.css'
})
export class UpdateDriverComponent {
  driver : Driver = new Driver();
  drivers : Driver[] = [];
  constructor(private db: DatabaseService, private router: Router) { }


  ngOnInit(){
    this.db.getDrivers().subscribe((data: any) => {
      this.drivers = data;
    });

  }

  updateDriver(_id: string, driver_license: string, driver_department: string){
    this.db.updateDriver(_id,driver_license,driver_department).subscribe((data) => {
      console.log("Driver updated");
      this.router.navigate(['/list-drivers']);
    }, (error) => {
      this.router.navigate(['/invalid-data']); 
  }
  );
  }
}
