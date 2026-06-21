import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EtudiantService {

  private etudiants: any[] = [];

  ajouter(etudiant: any) {
    this.etudiants.push(etudiant);
  }

  getAll() {
    return this.etudiants;
  }

  supprimer(id: number) {
    this.etudiants = this.etudiants.filter(
      e => e.id !== id
    );
  }
}