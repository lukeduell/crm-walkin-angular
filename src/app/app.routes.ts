// src/app/app.routes.ts
import { Routes }          from '@angular/router';
import { MainAuthComponent } from './main-auth';
import { ListComponent }   from './entries/list/list';
import { AddComponent }    from './entries/add/add';
import { EditComponent }   from './entries/edit/edit';
import { AuthGuard }       from './auth/auth.guard';

export const appRoutes: Routes = [
  { path: '', component: MainAuthComponent },
  {
    path: '',
    canActivate: [AuthGuard],
    children: [
      { path: 'entries', component: ListComponent },
      { path: 'entries/add', component: AddComponent, data: { roles: ['admin', 'user', 'customer'] } },
      { path: 'entries/edit/:id', component: EditComponent, data: { roles: ['admin', 'user'] } },
      {
        path: 'admin',
        data: { roles: ['admin'] },
        loadComponent: () => import('./admin/admin').then(m => m.AdminComponent),
        children: [
          {
            path: 'users',
            loadComponent: () => import('./admin/manage-users').then(m => m.ManageUsersComponent),
            data: { roles: ['admin'] }
          },
          {
            path: 'bk',
            loadComponent: () => import('./admin/bk-screen').then(m => m.BKScreenComponent),
            data: { roles: ['admin'] }
          },
          {
            path: 'todo',
            loadComponent: () => import('./admin/todo').then(m => m.TodoComponent),
            data: { roles: ['admin'] }
          },
          { path: '', redirectTo: 'users', pathMatch: 'full' }
        ]
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
