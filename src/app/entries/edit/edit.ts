import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { EntriesService, Entry } from '../../services/entries';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.html',
  styleUrls: ['./edit.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
})
export class EditComponent implements OnInit {
  editForm!: FormGroup;
  errorMessage!: string;
  entryId!: string;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private entries: EntriesService,
    public router: Router
  ) {}

  ngOnInit(): void {
    this.entryId = this.route.snapshot.paramMap.get('id')!;
    this.editForm = this.fb.group({
      firstandlast: ['', Validators.required],
      phonenum:     ['', Validators.required],
      date:         ['', Validators.required],
      status:       ['', Validators.required],
      line:         ['', Validators.required]
    });

    this.entries.getById(this.entryId).subscribe((data: Entry) => {
      this.editForm.patchValue({
        firstandlast: data.firstandlast,
        phonenum:     data.phonenum,
        date:         this.formatDate(data.date),
        status:       data.status,
        line:         data.line
      });
    });
  }

  formatDate(timestamp: any): string {
    const dt = timestamp?.seconds ? new Date(timestamp.seconds * 1000) : new Date(timestamp);
    return dt.toISOString().substring(0, 10);
  }

  async onSubmit(): Promise<void> {
    if (this.editForm.invalid) return;
    try {
      await this.entries.update(this.entryId, this.editForm.value);
      this.router.navigate(['/entries']);
    } catch (err: any) {
      this.errorMessage = err.message;
    }
  }

  async onDelete(): Promise<void> {
    if (confirm('Are you sure you want to delete this entry?')) {
      await this.entries.delete(this.entryId);
      this.router.navigate(['/entries']);
    }
  }
}