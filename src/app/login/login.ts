import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  username: string = '';
  password: string|number = '';

  constructor(private router: Router) {}
  login() {
    if(this.username && this.password){
      localStorage.setItem('user', this.username);
      this.router.navigate(['/todo']);

    }

}}
