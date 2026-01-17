import { Component } from '@angular/core';
import { NgIf,NgFor, NgOptimizedImage, } from "@angular/common";
import { Quest } from '../../model/Quest';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-question',
  imports: [NgIf, NgOptimizedImage,FormsModule,NgFor],
  templateUrl: './question.html',
  styleUrl: './question.css',
})

export class Question {
  db:Quest[]=[
    new Quest(1,"dou you love me?","i am all yours","yes","no"),
    new Quest(2,"please think again!","itni jaldi na mat bolo","yes","no"),
    new Quest(3,"ek baar soch lo!","kyu aisa kar rahi ho.Pls maan jao","yes","no"),
    new Quest(4,"oye sundari man bhi jao na! kitna code likh waogi!","bahut galat baat hain yrrr","yes","no"),
    new Quest(5,"Chalo i love you hi bol do","main chala jaunga","",""),

  ]
  count: number=0;
  
  missionFail():void{
    this.count++;
    if(this.count==4){
      this.startCountdown();
    }else{
      this.stopCountdown();
    }
  }
  rocketLaunch():void{
    this.count=5;
  }

  countdown = 10;
  reply = '';
  intervalId: any;
  startCountdown() {
    this.stopCountdown();    
    this.countdown = 10;       
  
    this.intervalId = setInterval(() => {
      this.countdown--;
  
      if (this.countdown === 0) {
        this.onTimeout();
        this.stopCountdown();
      }
    }, 1000);
  }
  stopCountdown() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
  onInputChange() {
    if (this.reply.toLowerCase() === 'i love you') {
      this.stopCountdown();
      this.count=this.count+1;
    }
  }

  onTimeout() {
    
    this.count=-1;
  }
  orbitItems = Array.from({ length: 8 }, (_, i) => i);


}
