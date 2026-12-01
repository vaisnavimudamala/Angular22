import { CanDeactivateFn } from '@angular/router';
import { Employeedetails } from './employeedetails/employeedetails';

export const logGuard: CanDeactivateFn<any> = (dashboardcom) => {

  if(dashboardcom.hasunsavedchanges)
  {
    return confirm('You have unsaved changes. Do you want to leave?');
  }
  return true;
};
