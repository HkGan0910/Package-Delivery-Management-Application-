import { Component } from '@angular/core';
import { Package } from '../models/package';
import { DatabaseService } from '../database.service';
import { Router,RouterLink } from '@angular/router';
import { Driver } from '../models/driver';
import { KiloToGramsPipe } from "../kilo-to-grams.pipe";
import { LowerToUppercasePipePipe } from "../lower-to-uppercase-pipe.pipe";

@Component({
  selector: 'app-list-packages',
  standalone: true,
  imports: [RouterLink, KiloToGramsPipe, LowerToUppercasePipePipe],
  templateUrl: './list-packages.component.html',
  styleUrl: './list-packages.component.css'
})
export class ListPackagesComponent {
  packages : Package[] = [];
  drivers : Driver[] = [];
  filteredDrivers : Driver[] = [];
  showDriver : boolean = false;

  constructor(private db: DatabaseService,private router: Router) { }

  ngOnInit(){
    this.db.getPackages().subscribe((data: any) => {
      this.packages = data;
    });

    this.db.getDrivers().subscribe((data: any) => {
      this.drivers = data;
    }
    );
  }
  

  deletePackage(package_id: string){
    this.db.deletePackage(package_id).subscribe((data) => {
      console.log("Package deleted");
      this.packages = this.packages.filter((pkg) => pkg.package_id !== package_id);
      this.router.navigate(['/list-packages']).then(() => {
        window.location.reload();

      }
      );
    });
  }

  getDriver(driver_id: string){
    this.filteredDrivers = this.drivers.filter((driver) => driver._id == driver_id);
    this.showDriver = true;
  }



}