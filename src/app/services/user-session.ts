import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserRecordModel } from './users';

@Injectable({ providedIn: 'root' })
export class UserSessionService {
  private _role$ = new BehaviorSubject<'admin' | 'user' | 'customer' | null>(null);
  private _user$ = new BehaviorSubject<UserRecordModel | null>(null);

  setUser(user: UserRecordModel) {
    this._user$.next(user);
    this._role$.next(user.role);
    localStorage.setItem('userRole', user.role);
  }

  clear() {
    this._user$.next(null);
    this._role$.next(null);
    localStorage.removeItem('userRole');
  }

  get role$(): Observable<'admin' | 'user' | 'customer' | null> {
    return this._role$.asObservable();
  }

  get user$(): Observable<UserRecordModel | null> {
    return this._user$.asObservable();
  }

  get role(): 'admin' | 'user' | 'customer' | null {
    return this._role$.value;
  }

  get user(): UserRecordModel | null {
    return this._user$.value;
  }
}
