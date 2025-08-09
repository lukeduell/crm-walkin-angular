import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  template: `
    <app-navbar *ngIf="!router.url.startsWith('/auth')"></app-navbar>
    <router-outlet></router-outlet>
  `
})
export class AppShellComponent {
  constructor(public router: Router) {}
}
