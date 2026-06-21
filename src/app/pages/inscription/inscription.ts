import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant } from '../../services/etudiant';

@Component({
  selector: 'app-inscription',
  imports: [FormsModule],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {

  constructor(private service: Etudiant) {}

  etudiant = {
    id: 0,
    nom: '',
    email: '',
    telephone: '',
    formation: ''
  };

  inscrire() {
    this.etudiant.id = Date.now();

    this.service.ajouter({ ...this.etudiant });

    alert('Inscription réussie !');

    this.etudiant = {
      id: 0,
      nom: '',
      email: '',
      telephone: '',
      formation: ''
    };
  }
}