import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CanActivateFn, Router } from '@angular/router';

import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = () => {
  const platformId = inject(PLATFORM_ID);

  // Sur le serveur / au prerender, localStorage n'existe pas : on laisse passer.
  // La vraie vérification a lieu côté navigateur (re-exécution du garde).
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  const auth = inject(Auth);
  const router = inject(Router);

  if (auth.estConnecte()) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
