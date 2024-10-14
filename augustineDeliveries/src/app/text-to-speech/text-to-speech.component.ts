import { Component } from '@angular/core';
import { DatabaseService } from '../database.service';
import { Router, RouterLink } from '@angular/router';
import { Driver } from '../models/driver';
import { io,Socket } from 'socket.io-client';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-text-to-speech',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './text-to-speech.component.html',
  styleUrl: './text-to-speech.component.css'
})
export class TextToSpeechComponent {
  drivers : Driver[] = [];
  textToConvert: string = '';
  speech: string = '';
  socket: Socket;
  showSpeech: boolean = false;
  constructor(private db: DatabaseService, private router: Router) { 
    this.socket = io();

  this.socket.on('speech', (data : any) => {
    console.log("Speech received");
    console.log(data);
    this.speech = data;
   
  });
  }

  ngOnInit(){
    this.db.getDrivers().subscribe((data: any) => {
      this.drivers = data;
    });



  }

  textToSpeech(text: string){   
    this.textToConvert = text;
    setTimeout(() => {
      this.showSpeech = false;
    }, 1000);

    setTimeout(() => {
      this.showSpeech = true;
      }
      , 3000);

    this.socket.emit('textToSpeech', text);
    
    

  }
  


}
