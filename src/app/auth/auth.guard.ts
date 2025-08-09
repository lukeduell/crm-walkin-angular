import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { Auth, onAuthStateChanged } from '@angular/fire/auth';
import { UserSessionService } from '../services/user-session';

export const AuthGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const userSession = inject(UserSessionService);
  const allowedRoles = route.data?.['roles'] as string[] | undefined;

  return new Promise<boolean>((resolve) => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // If no role restriction, allow
        if (!allowedRoles || allowedRoles.length === 0) {
          resolve(true);
          return;
        }
        // If user role is allowed, allow
        const role = userSession.role || localStorage.getItem('userRole');
        if (role && allowedRoles.includes(role)) {
          resolve(true);
        } else {
          router.navigate(['/entries']);
          resolve(false);
        }
      } else {
        router.navigate(['/']);
        resolve(false);
      }
    });
  });
};
