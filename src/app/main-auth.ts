import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './auth/login/login';
import { SignupComponent } from './auth/signup/signup';
import { ResetPasswordComponent } from './auth/reset-password/reset-password';

@Component({
  selector: 'app-main-auth',
  standalone: true,
  imports: [CommonModule, LoginComponent, SignupComponent, ResetPasswordComponent],
  template: `
    <div class="main-auth-container">
      <ng-container [ngSwitch]="view">
        <app-login *ngSwitchCase="'login'" (switchToSignup)="view = 'signup'" (switchToReset)="view = 'reset'"></app-login>
        <app-signup *ngSwitchCase="'signup'" (switchToLogin)="view = 'login'"></app-signup>
        <app-reset-password *ngSwitchCase="'reset'" (switchToLogin)="view = 'login'"></app-reset-password>
      </ng-container>
    </div>
  `
})
export class MainAuthComponent {
  view: 'login' | 'signup' | 'reset' = 'login';
}
