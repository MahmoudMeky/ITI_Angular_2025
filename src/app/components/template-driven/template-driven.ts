import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven',
  imports: [FormsModule],
  templateUrl: './template-driven.html',
  styleUrl: './template-driven.css',
})
export class TemplateDriven {

  myFullName!:string;

  submit(form: NgForm): void {
    console.log(form)
    if (form.invalid) {
      // alert('Form Invalid, Please type ...');
      return;
    }
    // console.log(form);
    // api call => form.value => Backend Endpoint => HttpClient.post
    const formValue = form.value;
    // const formValueWithToken = { ...formValue, token: 'Test' };
    // formValue?.name
    console.log(formValue);

    form.reset()
  }

}

interface FormValue {
  name: string;
  age: number;
  email: string;
  token: string;
}
