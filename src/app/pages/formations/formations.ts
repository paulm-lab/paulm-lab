import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Formation {
  titre: string;
  description: string;
  image: string;
  alt: string;
  duree: string;
  niveau: string;
  tags: string[];
}

@Component({
  selector: 'app-formations',
  imports: [RouterLink],
  templateUrl: './formations.html',
  styleUrl: './formations.css',
})
export class Formations {
  formations: Formation[] = [
    {
      titre: 'Technicien Support PC / Réseaux',
      description:
        'Formation destinée aux futurs techniciens informatiques. Apprenez le dépannage, les réseaux, Windows, Linux et la maintenance matérielle.',
      image: 'images/cfitech5.jpg',
      alt: 'Technicien Support PC / Réseaux',
      duree: '6 mois',
      niveau: 'Débutant',
      tags: ['Windows', 'Linux', 'Hardware', 'Réseaux'],
    },
    {
      titre: 'Développement Web',
      description:
        'HTML5, CSS3, JavaScript, Angular et React. Créez des sites web modernes et responsives.',
      image: 'images/cfitechweb1.jpg',
      alt: 'Développement Web',
      duree: '8 mois',
      niveau: 'Intermédiaire',
      tags: ['HTML', 'CSS', 'JavaScript', 'Angular'],
    },
    {
      titre: 'Web Développeur Full Stack',
      description:
        'Développement Front-End et Back-End avec PHP, Symfony, MySQL et JavaScript.',
      image: 'images/cfitechweb2.jpg',
      alt: 'Web Développeur Full Stack',
      duree: '12 mois',
      niveau: 'Avancé',
      tags: ['PHP', 'Symfony', 'MySQL', 'JavaScript'],
    },
  ];
}
