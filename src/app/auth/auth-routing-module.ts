import { NgModule }           from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent }     from './login/login';
import { SignupComponent }    from './signup/signup';
import { ResetPasswordComponent } from './reset-password/reset-password';

const routes: Routes = [
  { path: '',       component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'reset',  component: ResetPasswordComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthRoutingModule {}
