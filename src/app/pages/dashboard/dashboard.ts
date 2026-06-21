import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Etudiant, EtudiantModel } from '../../services/etudiant';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  etudiants: EtudiantModel[] = [];

  constructor(private service: Etudiant) {
    this.etudiants = this.service.getAll();
  }

  get totalInscriptions(): number {
    return this.etudiants.length;
  }
}
