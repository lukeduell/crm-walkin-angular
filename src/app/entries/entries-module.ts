import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AgGridModule } from 'ag-grid-angular';

import { EntriesRoutingModule } from './entries-routing-module';
import { ListComponent } from './list/list';
import { AddComponent } from './add/add';
import { EditComponent } from './edit/edit';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    AgGridModule,
    EntriesRoutingModule,
    ListComponent,
    AddComponent,
    EditComponent
  ]
})
export class EntriesModule {}