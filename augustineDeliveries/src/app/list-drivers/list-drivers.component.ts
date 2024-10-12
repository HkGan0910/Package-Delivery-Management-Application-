import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Driver } from '../models/driver';
import { Router, RouterLink } from '@angular/router';
import { Package } from '../models/package';
import { ListPackagesComponent } from "../list-packages/list-packages.component";
import { AddPackageComponent } from "../add-package/add-package.component";
import { LowerToUppercasePipePipe } from "../lower-to-uppercase-pipe.pipe";
import { KiloToGramsPipe } from "../kilo-to-grams.pipe";

@Component({
  selector: 'app-list-drivers',
  standalone: true,
  imports: [RouterLink, ListPackagesComponent, AddPackageComponent, LowerToUppercasePipePipe, KiloToGramsPipe],
  templateUrl: './list-drivers.component.html',
  styleUrls: ['./list-drivers.component.css']
})
export class ListDriversComponent {
  drivers : Driver[] = [];
  packages: Package[] = [];
  filteredPackages: Package[] = [];
  showPackages: boolean = false;
  constructor(private db: DatabaseService, private router: Router) { }

  ngOnInit(){
    this.db.getDrivers().subscribe((data: any) => {
      this.drivers = data;
    });

    this.db.getPackages().subscribe((data: any) => {
      this.packages = data
      

    });

    
  }



  deleteDriver(driver_id: string){
    this.db.deleteDriver(driver_id).subscribe((data) => {
      console.log("Driver deleted");
      this.drivers = this.drivers.filter((driver) => driver.driver_id !== driver_id);
      this.router.navigate(['/list-drivers']).then(() => {
        window.location.reload();
      }
      );
    });    
  }

  

  listPackages(driver_id: string){  
    this.filteredPackages = this.packages.filter((pkg) => pkg.driver_id === driver_id);
    this.showPackages = true;

    
  }
  


  
  

}
