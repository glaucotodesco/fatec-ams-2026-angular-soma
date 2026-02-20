import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-form',
  standalone: false,
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {

  formSoma: FormGroup;

  constructor(private formBuilder: FormBuilder) {
      this.formSoma = this.formBuilder.group({
        firstNumber: [10],
        secondNumber:[20]
      });
  }

}
