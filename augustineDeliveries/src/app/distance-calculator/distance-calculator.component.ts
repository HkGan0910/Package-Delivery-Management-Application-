import { Component } from '@angular/core';
import { Package } from '../models/package';
import { DatabaseService } from '../database.service';
import { Router } from '@angular/router';
import { io,Socket } from 'socket.io-client';

@Component({
  selector: 'app-distance-calculator',
  standalone: true,
  imports: [],
  templateUrl: './distance-calculator.component.html',
  styleUrl: './distance-calculator.component.css'
})
export class DistanceCalculatorComponent {
  packages : Package[] = [];
  socket: Socket;
  distance: any;
  constructor(private db : DatabaseService,private router: Router) { 
    this.socket = io();
    
    this.socket.on('distance-calculated', (data) => {
      this.distance = data;
    
    }
  );
  }

  ngOnInit(){
    this.db.getPackages().subscribe((data: any) => {
      this.packages = data;
    });
  }

  calculateDistance(package_destination: string){
    this.socket.emit('calculateDistance', package_destination);
  }
}
