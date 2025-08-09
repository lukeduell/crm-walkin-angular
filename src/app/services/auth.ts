import { Injectable, inject, Injector, runInInjectionContext } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private injector: Injector) {}

  signup(email: string, password: string) {
    return runInInjectionContext(this.injector, () => {
      const auth = inject(Auth);
      return createUserWithEmailAndPassword(auth, email, password);
    });
  }

  login(email: string, password: string) {
    return runInInjectionContext(this.injector, () => {
      const auth = inject(Auth);
      return signInWithEmailAndPassword(auth, email, password);
    });
  }

  resetPassword(email: string) {
    return runInInjectionContext(this.injector, () => {
      const auth = inject(Auth);
      return sendPasswordResetEmail(auth, email);
    });
  }
  
  logout() {
    return runInInjectionContext(this.injector, () => {
      const auth = inject(Auth);
      return signOut(auth);
    });
  }
}
