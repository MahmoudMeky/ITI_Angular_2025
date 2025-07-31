import { Component, inject } from '@angular/core';
import { Card } from './components/card/card';
import { Header } from "./components/header/header";
import { UserService } from './services/user-service';
import { Counter } from "./components/counter/counter";

@Component({
  selector: 'app-root',
  imports: [Card, Header, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Api Call => Users => User => Card


  userService=inject(UserService)

  userName: string = 'Sameh';
  bio: string = 'BIO Text';

  dataFromChild: string = 'No Data';


  onUserRemovedHandler(userName:string):void{
    // console.log(userName)

    this.dataFromChild = ` ${userName} Removed! `
  } 
  

}
