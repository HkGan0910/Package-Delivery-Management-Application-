import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router, RouterLink } from '@angular/router';
import { Package } from '../models/package';
import { KiloToGramsPipe } from "../kilo-to-grams.pipe";

@Component({
  selector: 'app-delete-package',
  standalone: true,
  imports: [RouterLink, KiloToGramsPipe],
  templateUrl: './delete-package.component.html',
  styleUrl: './delete-package.component.css'
})
export class DeletePackageComponent {
  packages : Package[] = [];
  constructor(private db: DatabaseService, private router: Router) { }

  ngOnInit(){
    this.db.getPackages().subscribe((data: any) => {
      this.packages = data;
    });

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
}
