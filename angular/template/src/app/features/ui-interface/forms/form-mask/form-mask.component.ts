import { Component, OnInit } from '@angular/core';
import { FormsModule, UntypedFormBuilder, UntypedFormGroup } from '@angular/forms';
import { routes } from '../../../../shared/routes/routes';
import { RouterLink } from '@angular/router';
import { NgxMaskDirective } from 'ngx-mask';
@Component({
    selector: 'app-form-mask',
    templateUrl: './form-mask.component.html',
    styleUrls: ['./form-mask.component.scss'],
    imports: [RouterLink,FormsModule,NgxMaskDirective]
})
export class FormMaskComponent implements OnInit {
  routes=routes
  public basicForm!: UntypedFormGroup;
 showMaskTyped="false"
  customPatterns = {
    V: { pattern: new RegExp("-?") },
    "0": { pattern: new RegExp("[0-9]") },
  };
  constructor(private formBuilder: UntypedFormBuilder) { }

  ngOnInit(): void {
    this.basicForm = this.formBuilder.group({
      txt: [""],
    });
  }

}
