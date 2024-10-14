import { Component } from '@angular/core';
import { Package } from '../models/package';
import { DatabaseService } from '../database.service';
import { Router, RouterLink } from '@angular/router';
import {io, Socket} from 'socket.io-client';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-translate',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './translate.component.html',
  styleUrl: './translate.component.css'
})
export class TranslateComponent {
  packages : Package[] = [];
  socket : Socket;
  textToTranslate : string = "";
  translatedText : string = "";
  translatedTexts : any[] = [];
  targetLanguage : string = "";
  filteredPackages : Package[] = [];
  showTranslatedText : boolean = false;

  constructor(private db: DatabaseService, private router: Router) { 
    this.socket = io();

    this.socket.on('translation', (data: any) => {
      this.translatedText = data;
      console.log(data);
    });
  }

  ngOnInit(){
    this.db.getPackages().subscribe((data: any) => {
      this.packages = data;
    });

  }

  translatePackage(text: string){
    try{
    
    if(this.targetLanguage.length == 2){
    this.textToTranslate = text;
    this.socket.emit('translate', text, this.targetLanguage);
    this.targetLanguage == 'es' ? this.targetLanguage = 'Spanish (es)' : this.targetLanguage == 'de' ? this.targetLanguage = 'German (de)' : this.targetLanguage = 'Chinese (zh)'
    
    setTimeout(() => {
    this.translatedTexts.push({text: text, language: this.targetLanguage, translation: this.translatedText});
    }, 2000);
    console.log(this.translatedTexts);
    this.showTranslatedText = true;
  }
  else{
    window.alert("Please select a language!");
  }
  }
  catch(error){
    console.log("Error translating text");
  }
  }
}

