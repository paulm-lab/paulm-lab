import { Routes } from '@angular/router';

import { Accueil } from './pages/accueil/accueil';
import { Formations } from './pages/formations/formations';
import { Inscription } from './pages/inscription/inscription';
import { Profil } from './pages/profil/profil';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'formations', component: Formations },
  { path: 'inscription', component: Inscription },
  { path: 'profil', component: Profil },
  { path: 'dashboard', component: Dashboard },
  { path: 'login', component: Login },
  { path: 'contact', component: Contact },
];
