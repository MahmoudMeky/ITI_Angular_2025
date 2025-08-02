import { Component,  } from '@angular/core';
import { TemplateDriven } from './components/template-driven/template-driven';
import { ReactiveForm } from "./components/reactive-form/reactive-form";


@Component({
  selector: 'app-root',
  imports: [TemplateDriven, ReactiveForm],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {



}
