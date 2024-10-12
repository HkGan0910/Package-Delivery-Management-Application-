import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { Package } from '../models/package';
import { FormsModule } from '@angular/forms';
import { Driver } from '../models/driver';

@Component({
  selector: 'app-add-package',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-package.component.html',
  styleUrl: './add-package.component.css'
})
export class AddPackageComponent {
  package : Package = new Package();
  drivers : Driver[] = [];
  constructor(private db: DatabaseService , private router: Router) { }


  ngOnInit(){
    this.db.getDrivers().subscribe((data: any) => {
      this.drivers = data;
    });
      
    }
    
  addPackage(){
    this.db.createPackage(this.package).subscribe((data) => {
      console.log("Package added");
      this.router.navigate(['/list-packages']);
    }
  ,  (error) => {
    this.router.navigate(['/invalid-data']); 
}
); 
  }

}
