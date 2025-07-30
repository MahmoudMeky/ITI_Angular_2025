import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  user: UserInterface = {
    id: 1,
    name: 'Mohamed',
    bio: 'Bio from Service',
  };

  setUserName(newName: string): void {
    this.user.name = newName;
  }


  isLoggedIn:boolean=false;
  users=[{},{},{}]

}

export interface UserInterface {
  id: number;
  name: string;
  bio: string;
  age?: number;
}
