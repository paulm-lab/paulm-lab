import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

import { Auth } from '../../services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private auth = inject(Auth);
  private router = inject(Router);

  estConnecte = this.auth.estConnecte;

  seDeconnecter(): void {
    this.auth.seDeconnecter();
    this.router.navigate(['/login']);
  }
}
