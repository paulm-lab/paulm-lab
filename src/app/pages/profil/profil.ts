import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-profil',
  imports: [FormsModule],
  templateUrl: './profil.html',
  styleUrl: './profil.css',
})
export class Profil {
  editMode = false;

  profil = {
    nom: 'Paul Minani',
    description: 'Étudiant en Développement Web',
    email: 'paul@gmail.com',
    telephone: '+32 123 456 789',
    formation: 'Web Développeur Full Stack',
    adresse: 'Bruxelles, Belgique',
  };

  constructor(private auth: Auth, private router: Router) {
    const email = this.auth.utilisateur();
    if (email) {
      this.profil.email = email;
    }
  }

  get initiales(): string {
    return this.profil.nom
      .split(' ')
      .filter((mot) => mot.length > 0)
      .map((mot) => mot[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  toggleEdit(): void {
    this.editMode = !this.editMode;
  }

  deconnexion(): void {
    this.auth.seDeconnecter();
    this.router.navigate(['/login']);
  }
}
