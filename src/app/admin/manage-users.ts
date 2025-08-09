import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridApi, GridReadyEvent, CellValueChangedEvent } from 'ag-grid-community';
import { UsersService, UserRecordModel } from '../services/users';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  templateUrl: './manage-users.html',
  styleUrls: ['./manage-users.scss']
})
export class ManageUsersComponent {
  undoChanges() {
    this.rowData = JSON.parse(JSON.stringify(this.originalRowData));
    this.pendingEdits = {};
    if (this.gridApi) {
      (this.gridApi as any).setRowData(this.rowData);
    }
  }
  get pendingEditsCount() {
    return Object.keys(this.pendingEdits || {}).length;
  }
  columnDefs: ColDef[] = [
    { field: 'email', headerName: 'Email', editable: false, minWidth: 220 },
    { field: 'displayName', headerName: 'Name', editable: true, minWidth: 160 },
    { field: 'role', headerName: 'Role', editable: true, minWidth: 120, cellEditor: 'agSelectCellEditor', cellEditorParams: { values: ['admin', 'user', 'customer'] } },
    { field: 'actions', headerName: 'Actions', cellRenderer: (params: any) => `<button class='ag-btn ag-btn-danger' data-action='delete'>Delete</button>`, editable: false, minWidth: 100 }
  ];
  rowData: UserRecordModel[] = [];
  originalRowData: UserRecordModel[] = [];
  defaultColDef = { resizable: true, sortable: true, filter: true, singleClickEdit: true };
  gridApi!: GridApi;
  pendingEdits: { [id: string]: Partial<UserRecordModel> } = {};

  constructor(private usersService: UsersService) {}

  onGridReady(params: GridReadyEvent) {
    this.gridApi = params.api;
    this.usersService.getAllUsers().subscribe((users: UserRecordModel[]) => {
      this.rowData = users;
      this.originalRowData = JSON.parse(JSON.stringify(users));
    });
  }

  onCellValueChanged(event: CellValueChangedEvent) {
    const data = event.data as UserRecordModel;
    if (!data.id) return;
    if (!this.pendingEdits[data.id]) this.pendingEdits[data.id] = {};
    if (event.colDef.field === 'role') {
      this.pendingEdits[data.id].role = data.role;
    }
    if (event.colDef.field === 'displayName') {
      this.pendingEdits[data.id].displayName = data.displayName;
    }
  }

  saveChanges() {
    // TODO: Show confirmation dialog and save edits
    alert('Save not yet implemented. Pending edits: ' + JSON.stringify(this.pendingEdits, null, 2));
  }

  onRowEditingStarted(event: any) {}
  onRowEditingStopped(event: any) {}
}
