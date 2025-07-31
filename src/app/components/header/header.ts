import { Component, inject } from '@angular/core';
import { UserInterface, UserService } from '../../services/user-service';
import { LoginBtn } from '../login-btn/login-btn';

@Component({
  selector: 'app-header',
  imports: [LoginBtn],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  userService = inject(UserService);
  user: UserInterface;
  constructor() {
    this.user = this.userService.user;
  }

  logOut(): void {
    this.userService.isLoggedIn = false;
  }
}
