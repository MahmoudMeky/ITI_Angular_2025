import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  counter: number = 0;
  counterDoubled: number = 0;

  counterSignal = signal(0);
  counterDoubledSignal = computed(() => this.counterSignal() * 2);

  loggedInSignal = signal<boolean>(false);

  // set
  // update
  // computed
  // effect

  constructor() {
    effect(() => {
      this.counterSignal()
      console.log('Counter Signal Changed!!')
    });
  }

  increaseCounter(): void {
    // this.counter++;
    this.counterSignal.update((val) => val + 1);
  }

  decreaseCounter(): void {
    // this.counter--;
    // this.counterSignal.set(10);
    this.counterSignal.update((val) => val - 1);
  }

  increaseAsync(): void {
    setTimeout(() => {
      // this.counter++;
      // console.log(this.counter);
      this.counterSignal.update((val) => val + 1);
    }, 50 );
  }
}

// Zonless / Zone.js
// Api Call Fetch , setTimeout , setInterval
