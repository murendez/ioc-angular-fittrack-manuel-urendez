
import { Routes } from '@angular/router';
import { Entrenaments } from './pages/entrenaments/entrenaments.component';
import { DetallEntrenament } from './pages/detall-entrenament/detall-entrenament.component';
import { Login } from './pages/login/login.component';
import { Gestio } from './pages/gestio/gestio.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

  // Ruta inicial
  { path: '', redirectTo: 'entrenaments', pathMatch: 'full' },

  // Catàleg i detall dels entrenaments
  {
    path: 'entrenaments',
    component: Entrenaments,
    data: { breadcrumb: 'Entrenaments' }
  },
  {
    path: 'entrenaments/:id',
    component: DetallEntrenament,
    data: { breadcrumb: 'Detall de l’entrenament' }
  },

  // Accés i gestió
  {
    path: 'login',
    component: Login,
    data: { breadcrumb: 'Iniciar sessió' }
  },
  {
    path: 'gestio',
    component: Gestio,
    canActivate: [authGuard],
    data: { breadcrumb: 'Gestió' }
  },

  // Càrrega diferida de les estadístiques
  {
    path: 'estadistiques',
    loadComponent: () => import('./pages/estadistiques/estadistiques.component')
      .then(m => m.Estadistiques),
    data: { breadcrumb: 'Estadístiques' }
  },

  // Ruta comodí
  { path: '**', redirectTo: 'entrenaments' }

];
