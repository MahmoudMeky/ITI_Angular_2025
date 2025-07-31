import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  isLoggedIn: boolean = false;

  users = [
    { id: 1, name: 'Ahmed' },
    { id: 2, name: 'Sara' },
    { id: 3, name: 'Sameh' },
    { id: 4, name: 'Amina' },
    { id: 5, name: 'Saad' },
    { id: 6, name: 'Ehab' },
  ];

  getUserById(id: number) {
    return this.users.find((el) => el.id == id);
  }
}

export interface UserInterface {
  id: number;
  name: string;
  bio: string;
  age?: number;
}
