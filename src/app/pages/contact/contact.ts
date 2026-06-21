import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  message = {
    nom: '',
    email: '',
    sujet: '',
    contenu: '',
  };

  envoyer(): void {
    alert('Votre message a bien été envoyé !');

    this.message = {
      nom: '',
      email: '',
      sujet: '',
      contenu: '',
    };
  }
}
