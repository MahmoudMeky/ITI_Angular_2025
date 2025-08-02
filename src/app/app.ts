import { Component,  } from '@angular/core';
import { TemplateDriven } from './components/template-driven/template-driven';


@Component({
  selector: 'app-root',
  imports: [TemplateDriven],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {



}
