import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Driver } from '../models/driver';
import { Router, RouterLink } from '@angular/router';
import { LowerToUppercasePipePipe } from "../lower-to-uppercase-pipe.pipe";


@Component({
  selector: 'app-delete-driver',
  standalone: true,
  imports: [RouterLink, LowerToUppercasePipePipe],
  templateUrl: './delete-driver.component.html',
  styleUrl: './delete-driver.component.css'
})
export class DeleteDriverComponent {
  drivers : Driver[] = [];
  constructor(private db: DatabaseService, private router: Router) { }

  ngOnInit(){
    this.db.getDrivers().subscribe((data: any) => {
      this.drivers = data;
    });

  }

  deleteDriver(driver_id: string){
    this.db.deleteDriver(driver_id).subscribe((data) => {
      console.log("Driver deleted");
      this.drivers = this.drivers.filter((driver) => driver.driver_id !== driver_id);
      this.router.navigate(['/list-drivers']);
    },
    );
}
}
