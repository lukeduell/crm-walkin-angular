import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AuthService }                    from '../../services/auth';
import { Router }                         from '@angular/router';
import { CommonModule }                   from '@angular/common';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.html',
  styleUrls: ['./signup.scss'],
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
})
export class SignupComponent implements OnInit {
  signupForm!: FormGroup;
  errorMessage!: string;
  @Output() switchToLogin = new EventEmitter<void>();

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.signupForm = this.fb.group({
      email:    ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async onSubmit() {
    if (this.signupForm.invalid) return;
    const { email, password } = this.signupForm.value;
    try {
      await this.authService.signup(email, password);
      this.router.navigate(['/entries']);
    } catch (err: any) {
      this.errorMessage = err.message;
    }
  }
}
