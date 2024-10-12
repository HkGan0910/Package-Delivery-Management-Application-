import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { Package } from '../models/package';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-package',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-package.component.html',
  styleUrl: './update-package.component.css'
})
export class UpdatePackageComponent {
  package : Package = new Package();
  packages : Package[] = [];
  constructor(private db: DatabaseService, private router: Router) { }

  ngOnInit(){
    this.db.getPackages().subscribe((data: any) => {
      this.packages = data;
    });

  }

  updatePackage(package_id: string,package_destination: string){
    this.db.updatePackage(package_id,package_destination).subscribe((data) => {
      console.log("Package updated");
      this.router.navigate(['/list-packages']);
    }, (error) => {
      this.router.navigate(['/invalid-data']); 
  }
  );
  
}
}
