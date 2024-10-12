import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { Driver } from '../models/driver';
import { Package } from '../models/package';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [],
  templateUrl: './statistics.component.html',
  styleUrl: './statistics.component.css'
})
export class StatisticsComponent {
  drivers_num : number = 0;
  packages_num : number = 0;
  stats : any = [];

  
  constructor(private db: DatabaseService, private router: Router) { }

  ngOnInit(){
    this.db.getDriversNum().subscribe((data: any) => {
      this.drivers_num = data;
    });
    this.db.getPackagesNum().subscribe((data: any) => {
      this.packages_num = data;
    });

    this.db.getStats().subscribe((data: any) => {
      this.stats = data;
    }
  );
  }

}
