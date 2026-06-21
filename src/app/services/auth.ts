import { Injectable, Inject, PLATFORM_ID, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const STORAGE_KEY = 'cfitech_auth';

// Compte de démonstration (pas de backend)
const DEMO_EMAIL = 'admin@cfitech.be';
const DEMO_PASSWORD = 'admin123';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly isBrowser: boolean;

  /** Email de l'utilisateur connecté, ou null. */
  readonly utilisateur = signal<string | null>(null);

  /** Vrai si un utilisateur est connecté. */
  readonly estConnecte = computed(() => this.utilisateur() !== null);

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);

    if (this.isBrowser) {
      this.utilisateur.set(localStorage.getItem(STORAGE_KEY));
    }
  }

  /** Tente la connexion. Retourne true si les identifiants sont valides. */
  seConnecter(email: string, motDePasse: string): boolean {
    if (email === DEMO_EMAIL && motDePasse === DEMO_PASSWORD) {
      this.utilisateur.set(email);

      if (this.isBrowser) {
        localStorage.setItem(STORAGE_KEY, email);
      }

      return true;
    }

    return false;
  }

  seDeconnecter(): void {
    this.utilisateur.set(null);

    if (this.isBrowser) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
}
