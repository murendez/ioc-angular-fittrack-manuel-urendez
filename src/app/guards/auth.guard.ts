
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  // Permetem l'accés si l'usuari està autenticat
  if (authService.autenticat()) {
    return true;
  }

  // Redirigim al login i guardem la ruta original
  return router.createUrlTree(['/login'], {
    queryParams: {
      returnUrl: state.url
    }
  });

};
