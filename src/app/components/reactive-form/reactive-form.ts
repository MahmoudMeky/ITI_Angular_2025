import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { debounceTime, Subscription } from 'rxjs';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  subscription!: Subscription;
  subscriptions: Subscription[] = [];
  myForm!: FormGroup;
  phoneAdded: boolean = false;
  constructor(
    private formBuilder: FormBuilder,
    private httpClient: HttpClient
  ) {
    this.myForm = this.formBuilder.group({
      fullName: ['', [Validators.minLength(5), Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      age: ['', [Validators.required, Validators.min(18)]],
    });
  }

  addPhoneInput(): void {
    this.phoneAdded = true;
    this.myForm.addControl('phone', new FormControl(''));
  }

  ngOnInit(): void {
    // const sub = this.myForm.valueChanges
    //   .pipe(debounceTime(500))
    //   .subscribe((val) => {
    //     console.log(val);
    //     const formValue = JSON.stringify(val);
    //     window.localStorage.setItem('myFormValue', formValue);
    //   });
    // this.subscriptions.push(sub);
    // const formValueParsed = JSON.parse(
    //   window.localStorage.getItem('myFormValue') ?? ''
    // );
    // if (formValueParsed) {
    //   this.myForm.setValue(formValueParsed);
    // }
  }

  // Form
  // myForm = new FormGroup({
  //   fullName: new FormControl('', [
  //     Validators.required,
  //     Validators.minLength(5),
  //   ]),
  //   email: new FormControl('', [Validators.required, Validators.email]),
  //   age: new FormControl('', [Validators.required, Validators.min(18)]),
  //   // token: new FormControl('Test'),
  // });

  submit(): void {
    // if (this.myForm.invalid) {
    //   alert('Form Invalid');
    //   return;
    // }
    // console.log(this.myForm.value);
    // console.log(this.myForm.value);

    let endPoint = environment.endPoint;
    console.log(endPoint)
    // this.httpClient.post(endPoint, this.myForm.value).subscribe();

    // this.myForm.reset(); // Removed From UI
    // // if (this.subscription) {
    // //   this.subscription.unsubscribe();
    // // }
  }

  get fullNameControl() {
    return this.myForm.get('fullName');
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.

    this.subscriptions.forEach((sub) => sub.unsubscribe());
  }
}
interface FormValue {
  fullName: string;
  age: number;
  email: string;
  token: string;
}
