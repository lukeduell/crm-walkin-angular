import { Component, OnInit, Output, EventEmitter }                from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AuthService }                      from '../../services/auth';
import { CommonModule }                    from '@angular/common';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
})
export class ResetPasswordComponent implements OnInit {
  resetForm!: FormGroup;
  message!: string;
  errorMessage!: string;
  @Output() switchToLogin = new EventEmitter<void>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.resetForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  async onSubmit() {
    if (this.resetForm.invalid) return;
    const { email } = this.resetForm.value;
    try {
      await this.authService.resetPassword(email);
      this.message = 'Password reset email sent.';
    } catch (err: any) {
      this.errorMessage = err.message;
    }
  }

  switchToLoginView() {
    this.switchToLogin.emit();
  }
}
