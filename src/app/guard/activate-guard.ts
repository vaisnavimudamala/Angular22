import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';

export const activateGuard: CanActivateChildFn = (childRoute, state) => {
  
const router = inject(Router);

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  if (isLoggedIn) {
    return true;
  }

  return router.createUrlTree(['/login']);
};


