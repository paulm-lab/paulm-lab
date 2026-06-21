import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Auth } from '../../services/auth';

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

  erreur = '';

  constructor(private auth: Auth, private router: Router) {}

  seConnecter(): void {
    const ok = this.auth.seConnecter(this.identifiants.email, this.identifiants.motDePasse);

    if (ok) {
      this.erreur = '';
      this.router.navigate(['/dashboard']);
    } else {
      this.erreur = 'Email ou mot de passe incorrect.';
    }
  }
}
