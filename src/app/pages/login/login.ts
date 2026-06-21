import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  identifiants = {
    email: '',
    motDePasse: '',
  };

  constructor(private router: Router) {}

  seConnecter(): void {
    this.router.navigate(['/dashboard']);
  }
}
