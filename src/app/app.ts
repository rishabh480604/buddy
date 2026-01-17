import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Quest } from './model/Quest';
import { NgPlural} from "@angular/common";
import { Question } from './component/question/question';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgPlural,Question],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('buddy');

  count : number=0;
  db:Quest[]=[
    new Quest(1,"dou you love me?","nvn is all yours","yes","no"),
    new Quest(2,"dou you hate me?","nvn is all yours","yes","no"),
    new Quest(-1,"dou you love .","i am is all yours","yes","no"),

  ];
  
}

