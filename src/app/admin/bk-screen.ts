import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AgGridModule } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { EntriesService, Entry } from '../services/entries';
import { collection, collectionData, Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-bk-screen',
  standalone: true,
  imports: [CommonModule, AgGridModule],
  templateUrl: './bk-screen.html',
  styleUrls: ['./bk-screen.scss']
})
export class BKScreenComponent implements OnInit {
  entryColumnDefs: ColDef[] = [
    {
      field: 'status',
      headerName: 'Stage',
      minWidth: 120,
      valueGetter: (params: any) => {
        const now = new Date();
        let date: Date | null = null;
        if (params.data?.date?.seconds) {
          date = new Date(params.data.date.seconds * 1000);
        } else if (params.data?.date) {
          date = new Date(params.data.date);
        }
        if (
          params.data?.status !== 'Complete' &&
          date &&
          (now.getTime() - date.getTime()) > 7 * 24 * 60 * 60 * 1000
        ) {
          return 'Overdue';
        }
        return params.data?.status;
      },
      cellStyle: (params: any) => {
        if (params.value === 'Complete') {
          return {
            backgroundColor: '#d4edda',
            color: '#155724',
            fontWeight: '600'
          };
        }
        if (params.value === 'Overdue') {
          return {
            backgroundColor: '#f8d7da',
            color: '#721c24',
            fontWeight: '600'
          };
        }
        return null;
      },
    },
    {
      field: 'date',
      headerName: 'Date',
      minWidth: 140,
      valueFormatter: (params: any) => {
        if (params.value?.seconds) {
          return new Date(params.value.seconds * 1000).toLocaleString();
        }
        if (params.value) {
          return new Date(params.value).toLocaleString();
        }
        return '';
      }
    },
    {
      field: 'firstandlast',
      headerName: 'Name',
      minWidth: 180,
    },
    {
      field: 'description',
      headerName: 'Description',
      minWidth: 180,
    },
    {
      field: 'color',
      headerName: 'Color',
      minWidth: 100,
      valueGetter: (params: any) => params.data?.color || '',
    },
  ];
  todoColumnDefs: ColDef[] = [
    { field: 'text', headerName: 'Task', minWidth: 200 },
  ];
  entryRowData: Entry[] = [];
  todoRowData: any[] = [];
  defaultColDef = { resizable: true, sortable: true, filter: true };

  gridOptions = {
    rowClassRules: {
      'row-complete': (params: any) => params.data?.status === 'Complete',
      'row-old': (params: any) => {
        if (!params.data?.date) return false;
        const now = new Date();
        const date = params.data.date?.seconds ? new Date(params.data.date.seconds * 1000) : new Date(params.data.date);
        return params.data.status !== 'Complete' && (now.getTime() - date.getTime()) > 7 * 24 * 60 * 60 * 1000;
      }
    }
  };

  constructor(private entries: EntriesService, private firestore: Firestore) {}

  ngOnInit() {
    this.entries.getAll().subscribe(data => {
      // Strictly partition and sort
      const overdue: Entry[] = [];
      const incomplete: Entry[] = [];
      const complete: Entry[] = [];
      for (const e of data) {
        if (this.isOverdue(e)) {
          overdue.push(e);
        } else if (e.status !== 'Complete') {
          incomplete.push(e);
        } else {
          complete.push(e);
        }
      }
      // Overdue: oldest first
      overdue.sort((a, b) => {
        const dateA = a.date?.seconds ? new Date(a.date.seconds * 1000) : new Date(a.date);
        const dateB = b.date?.seconds ? new Date(b.date.seconds * 1000) : new Date(b.date);
        return dateA.getTime() - dateB.getTime();
      });
      // Incomplete: oldest first
      incomplete.sort((a, b) => {
        const dateA = a.date?.seconds ? new Date(a.date.seconds * 1000) : new Date(a.date);
        const dateB = b.date?.seconds ? new Date(b.date.seconds * 1000) : new Date(b.date);
        return dateA.getTime() - dateB.getTime();
      });
      // Complete: newest first
      complete.sort((a, b) => {
        const dateA = a.date?.seconds ? new Date(a.date.seconds * 1000) : new Date(a.date);
        const dateB = b.date?.seconds ? new Date(b.date.seconds * 1000) : new Date(b.date);
        return dateB.getTime() - dateA.getTime();
      });
      // Final order: Overdue, Incomplete, Complete
      this.entryRowData = [...overdue, ...incomplete, ...complete];
    });
    const todoCol = collection(this.firestore, 'TodoCollection');
    collectionData(todoCol, { idField: 'id' }).subscribe(todos => {
      if (!todos || !Array.isArray(todos)) {
        console.warn('No todos found in TodoCollection or data is not an array:', todos);
        this.todoRowData = [];
      } else {
        this.todoRowData = todos;
      }
    });
  }

  // entrySort removed: manual sorting is now enforced in ngOnInit

  isOverdue(entry: Entry): boolean {
    if (entry.status === 'Complete') return false;
    const now = new Date();
    const date = entry.date?.seconds ? new Date(entry.date.seconds * 1000) : new Date(entry.date);
    return (now.getTime() - date.getTime()) > 7 * 24 * 60 * 60 * 1000;
  }
}
