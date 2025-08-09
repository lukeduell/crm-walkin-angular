import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from '../auth/auth.guard';
import { ListComponent } from './list/list';
import { AddComponent } from './add/add';
import { EditComponent } from './edit/edit';

const routes: Routes = [
  { path: 'entries',         component: ListComponent, canActivate: [AuthGuard] },
  { path: 'entries/add',     component: AddComponent,  canActivate: [AuthGuard] },
  { path: 'entries/edit/:id', component: EditComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EntriesRoutingModule {}