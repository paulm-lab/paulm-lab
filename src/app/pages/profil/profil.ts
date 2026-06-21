import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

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

  constructor(private router: Router) {}

  toggleEdit(): void {
    this.editMode = !this.editMode;
  }

  deconnexion(): void {
    this.router.navigate(['/login']);
  }
}
