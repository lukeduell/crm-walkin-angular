import { Component, OnInit } from '@angular/core';
import { ColDef, CellClickedEvent, ValueFormatterParams, GridOptions, GridApi, FirstDataRenderedEvent, GridReadyEvent } from 'ag-grid-community';
import { EntriesService, Entry } from '../../services/entries';
import { Router } from '@angular/router';
import { AgGridModule } from 'ag-grid-angular';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrls: ['./list.scss'],
  standalone: true,
  imports: [AgGridModule],
})
export class ListComponent implements OnInit {
  columnDefs: ColDef[] = [
    {
      field: 'status',
      headerName: 'Status',
      sortable: true,
      filter: true,
      cellEditor: 'agSelectCellEditor',
      cellEditorParams: {
        values: ['Waiting', 'In Progress', 'Complete', 'Cancelled'],
      },
      editable: true,
      minWidth: 140,
      pinned: 'left',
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
        const now = new Date();
        let date: Date | null = null;
        if (params.data?.date?.seconds) {
          date = new Date(params.data.date.seconds * 1000);
        } else if (params.data?.date) {
          date = new Date(params.data.date);
        }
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
      headerName: 'Arrived',
      sortable: true,
      filter: 'agDateColumnFilter',
      valueFormatter: this.dateFormatter.bind(this),
      minWidth: 140,
      sort: 'desc',
    },
    {
      field: 'firstandlast',
      headerName: 'Name',
      sortable: true,
      filter: true,
      minWidth: 180,
    },
    {
      field: 'phonenum',
      headerName: 'Phone',
      sortable: true,
      filter: true,
      minWidth: 140,
    },
    {
      field: 'description',
      headerName: 'Description',
      sortable: true,
      filter: true,
      editable: true,
      minWidth: 180,
    },
  ];

  gridApi!: GridApi;

  gridOptions: GridOptions = {
    animateRows: true,
    rowSelection: 'single',
    suppressRowClickSelection: false,
    defaultColDef: {
      resizable: true,
      filter: true,
      sortable: true,
      menuTabs: ['filterMenuTab', 'generalMenuTab', 'columnsMenuTab'],
    },
    rowClassRules: {
      'row-complete': params => params.data?.status === 'Complete',
      'row-old': params => {
        if (!params.data?.date) return false;
        const now = new Date();
        const date = params.data.date.seconds ? new Date(params.data.date.seconds * 1000) : new Date(params.data.date);
        return params.data.status !== 'Complete' && (now.getTime() - date.getTime()) > 7 * 24 * 60 * 60 * 1000;
      }
    },
    onGridReady: (params: GridReadyEvent) => {
      this.gridApi = params.api;
    },
    onFirstDataRendered: (params: FirstDataRenderedEvent) => {
      const allColumnIds: string[] = [];
      params.api.getColumns()?.forEach((col: any) => allColumnIds.push(col.getColId()));
      params.api.autoSizeColumns(allColumnIds, false);
    },
  };

  rowData: Entry[] = [];

  constructor(public router: Router, private entries: EntriesService) {}

  ngOnInit(): void {
    this.entries.getAll().subscribe(data => (this.rowData = data));
  }

  onCellClicked(event: CellClickedEvent): void {
    this.router.navigate(['/entries/edit', event.data.id]);
  }

  dateFormatter(params: ValueFormatterParams): string {
    if (params.value?.seconds) {
      return new Date(params.value.seconds * 1000).toLocaleString();
    }
    return '';
  }
}