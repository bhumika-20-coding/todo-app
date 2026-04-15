import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  username: string | null = '';

  constructor(private router: Router) {
    this.username = localStorage.getItem('user');
  }

  goToTodo() {
    if (this.username) {
      this.router.navigate(['/todo']);
    } else {
      this.router.navigate(['/login']);
    }
  }
}