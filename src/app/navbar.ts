import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss'],
  standalone: true,
  imports: [RouterModule, CommonModule],
})
export class NavbarComponent {
  dropdownOpen = false;
  constructor(public router: Router) {}

  toggleDropdown() {
    this.dropdownOpen = !this.dropdownOpen;
  }

  closeDropdown() {
    setTimeout(() => (this.dropdownOpen = false), 100);
  }

  logout(event: Event) {
    event.stopPropagation();
    // TODO: Implement actual logout logic here
    window.location.href = '/auth';
  }
}
