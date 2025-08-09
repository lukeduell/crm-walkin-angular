import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { EntriesService } from '../../services/entries';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add',
  templateUrl: './add.html',
  styleUrls: ['./add.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
})
export class AddComponent implements OnInit {
  addForm!: FormGroup;
  errorMessage!: string;

  constructor(
    private fb: FormBuilder,
    private entries: EntriesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.addForm = this.fb.group({
      firstandlast: ['', Validators.required],
      phonenum:     ['', Validators.required],
      date:         [new Date().toISOString().substring(0,10), Validators.required],
      status:       ['', Validators.required],
      line:         ['', Validators.required]
    });
  }

  async onSubmit(): Promise<void> {
    if (this.addForm.invalid) return;
    try {
      await this.entries.add(this.addForm.value);
      this.router.navigate(['/entries']);
    } catch (err: any) {
      this.errorMessage = err.message;
    }
  }
}