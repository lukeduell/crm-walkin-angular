import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef, GridApi } from 'ag-grid-community';
import { Firestore, collection, collectionData, doc, updateDoc, addDoc, deleteDoc } from '@angular/fire/firestore';

import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TodoService {
  constructor(private firestore: Firestore) {}
  delete(id: string) {
    const todoDoc = doc(this.firestore, `TodoCollection/${id}`);
    return deleteDoc(todoDoc);
  }
}
import { Observable } from 'rxjs';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  templateUrl: './todo.html',
  styleUrls: ['./todo.scss']
})
export class TodoComponent implements OnInit {
  todoColumnDefs: ColDef[] = [
    { field: 'text', headerName: 'Task', minWidth: 200, flex: 1, editable: true },
    {
      headerName: '',
      field: 'actions',
      minWidth: 100,
      flex: 0.3,
      cellRenderer: (params: any) => {
        const btn = document.createElement('button');
        btn.innerText = 'Delete Task';
        btn.title = 'Delete Task';
        btn.className = 'ag-btn ag-btn-danger';
        btn.style.width = '100%';
        btn.style.minWidth = '80px';
        btn.onclick = (e: Event) => {
          e.stopPropagation();
          // Use the correct context for delete
          (params.context && params.context.componentParent ? params.context.componentParent : null)?.deleteTask(params.data.id);
        };
        return btn;
      },
      editable: false,
      suppressMovable: true,
      resizable: true,
      sortable: false,
      filter: false
    }
  ];
  todoRowData: any[] = [];
  defaultColDef = { resizable: true, sortable: true, filter: true };
  gridApi!: GridApi;

  gridContext = { componentParent: this };
  gridOptions = { context: this.gridContext };

  constructor(private firestore: Firestore, private todoService: TodoService) {}

  ngOnInit() {
    const todoCol = collection(this.firestore, 'TodoCollection');
    collectionData(todoCol, { idField: 'id' }).subscribe(todos => {
      this.todoRowData = todos;
    });
  }

  onCellValueChanged(event: any) {
    const todoCol = collection(this.firestore, 'TodoCollection');
    const todoDoc = doc(this.firestore, `TodoCollection/${event.data.id}`);
    updateDoc(todoDoc, { text: event.data.text });
  }

  addTask() {
    const todoCol = collection(this.firestore, 'TodoCollection');
    addDoc(todoCol, { text: '' });
  }

  async deleteTask(id: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await this.todoService.delete(id);
      } catch (err) {
        console.error('Failed to delete task:', err);
      }
    }
  }
}
