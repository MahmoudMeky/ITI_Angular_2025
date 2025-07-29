import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReverseWordPipe } from '../../pipes/reverse-word-pipe-pipe';

@Component({
  selector: 'app-card',
  imports: [CommonModule,ReverseWordPipe],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  userName: string = 'momom';
}
