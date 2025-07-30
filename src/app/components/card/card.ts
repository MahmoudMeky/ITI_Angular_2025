import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { UserInterface, UserService } from '../../services/user-service';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  @Input({required:true}) userNameInput: string = 'No User Name Provided';

  @Input() bioInput:string="No Bio"

  @Output() onUserRemoved = new EventEmitter();

  // Ouput to App => User Removed

  // removeCard():void{
  //   alert('Removed!')
  //   this.onUserRemoved.emit(this.userName)
  // }

  // @ViewChild('userNameContainer') userNameContainer21!: ElementRef;

  // @ViewChildren('items') items!: QueryList<ElementRef>;

  removeUser(): void {
    this.onUserRemoved.emit(true);
  }

  // itemsArr=[1,2,3]
}
