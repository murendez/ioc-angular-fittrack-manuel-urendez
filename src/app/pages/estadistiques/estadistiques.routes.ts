
import { Routes } from '@angular/router';
import { Estadistiques } from './estadistiques.component';

// Rutes de la secció d'estadístiques
export const ESTADISTIQUES_ROUTES: Routes = [
  {
    path: '',
    component: Estadistiques,
    data: { breadcrumb: 'Estadístiques' }
  }
];
