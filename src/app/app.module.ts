// src/app/app.module.ts
import { NgModule }             from '@angular/core';
import { BrowserModule }        from '@angular/platform-browser';
import { RouterModule }         from '@angular/router';
import { appRoutes }            from './app.routes';
import { AuthModule }           from './auth/auth-module';
import { EntriesModule }        from './entries/entries-module';
import { AgGridModule }         from 'ag-grid-angular';
import { AngularFireModule }    from '@angular/fire/compat';
import { AngularFireAuthModule }from '@angular/fire/compat/auth';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { environment }          from '../environments/environment';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

@NgModule({
  imports: [
    BrowserModule,
    RouterModule.forRoot(appRoutes),
    AuthModule,
    EntriesModule,
    AgGridModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFireAuthModule,
    AngularFirestoreModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class AppModule {}
