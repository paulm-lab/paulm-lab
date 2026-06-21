import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface EtudiantModel {
  id: number;
  nom: string;
  email: string;
  telephone: string;
  formation: string;
}

const STORAGE_KEY = 'cfitech_etudiants';

@Injectable({
  providedIn: 'root',
})
export class Etudiant {
  private etudiants: EtudiantModel[] = [];
  private readonly isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.etudiants = this.charger();
  }

  ajouter(etudiant: EtudiantModel): void {
    this.etudiants.push(etudiant);
    this.sauvegarder();
  }

  getAll(): EtudiantModel[] {
    return this.etudiants;
  }

  count(): number {
    return this.etudiants.length;
  }

  private charger(): EtudiantModel[] {
    if (!this.isBrowser) {
      return [];
    }

    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      return [];
    }

    try {
      return JSON.parse(data) as EtudiantModel[];
    } catch {
      return [];
    }
  }

  private sauvegarder(): void {
    if (!this.isBrowser) {
      return;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.etudiants));
  }
}
