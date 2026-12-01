import { CanActivateChildFn } from '@angular/router';

export const autthoGuard: CanActivateChildFn = (childRoute, state) => {
  return true;
};
