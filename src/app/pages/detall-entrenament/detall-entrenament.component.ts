
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { switchMap, catchError, of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Entrenament } from '../../models/entrenament.model';
import { EntrenamentService } from '../../services/entrenament.service';

@Component({
  selector: 'app-detall-entrenament',
  imports: [DatePipe],
  templateUrl: './detall-entrenament.component.html',
  styleUrl: './detall-entrenament.component.scss'
})
export class DetallEntrenament {

  private readonly route = inject(ActivatedRoute);
  private readonly entrenamentService = inject(EntrenamentService);
  private readonly router = inject(Router);

  // Guardem les dades i l'estat de la càrrega
  entrenament = signal<Entrenament | null>(null);
  carregant = signal(true);
  error = signal('');
  // Guardem la pestanya activa
  pestanya = signal('detall');

  constructor() {

    // Llegim l'identificador de la ruta
    this.route.paramMap.pipe(
      switchMap(params => {
        const id = params.get('id');

        this.carregant.set(true);
        this.error.set('');
        this.entrenament.set(null);

        if (!id) {
          this.error.set('Identificador no vàlid.');
          return of(null);
        }

        // Consultem l'entrenament a l'API
        return this.entrenamentService.obtenirEntrenamentPerId(id).pipe(
          catchError(() => {
            this.error.set('No s’ha pogut carregar l’entrenament.');
            return of(null);
          })
        );
      }),
      takeUntilDestroyed()
    ).subscribe(dades => {
      this.entrenament.set(dades);
      this.carregant.set(false);
    });

    // Llegim la pestanya seleccionada des de la URL
    this.route.queryParamMap.pipe(
      takeUntilDestroyed()
    ).subscribe(params => {
      const tab = params.get('tab');

      if (tab === 'ubicacio' || tab === 'dades') {
        this.pestanya.set(tab);
      } else {
        this.pestanya.set('detall');
      }
    });
  }

  // Canviem la pestanya i actualitzem la URL
  canviarPestanya(tab: string): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge'
    });
  }

}
