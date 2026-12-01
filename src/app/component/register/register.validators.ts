import { AbstractControl,ValidationErrors } from "@angular/forms";


export function alphabetValidator(
  control: AbstractControl
): ValidationErrors | null {

  const value = control.value;

  if (!value) {
    return null;
  }

  const isValid = /^[a-zA-Z]+$/.test(value);

  return isValid ? null : { alphabetError: true };
}