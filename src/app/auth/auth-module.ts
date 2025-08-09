// src/app/auth/auth-module.ts
import { NgModule } from '@angular/core';
import { AuthRoutingModule } from './auth-routing-module';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { ResetPasswordComponent } from './reset-password/reset-password';

@NgModule({
  imports: [
    AuthRoutingModule,
    LoginComponent,
    SignupComponent,
    ResetPasswordComponent
  ]
})
export class AuthModule {}
