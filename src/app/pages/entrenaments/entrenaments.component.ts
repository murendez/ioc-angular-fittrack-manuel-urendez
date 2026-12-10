
import { Component, inject, signal, computed } from '@angular/core';
import { LlistaEntrenaments } from '../../components/llista-entrenaments/llista-entrenaments.component';
import { FiltreEntrenaments } from '../../components/filtre-entrenaments/filtre-entrenaments.component';
import { Entrenament } from '../../models/entrenament.model';
import { EntrenamentService, normalitzarText } from '../../services/entrenament.service';
import { Router, ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { provideRouter } from '@angular/router';

@Component({
  selector: 'app-entrenaments',
  imports: [LlistaEntrenaments, FiltreEntrenaments],
  templateUrl: './entrenaments.component.html',
  styleUrl: './entrenaments.component.scss'
})
export class Entrenaments {

  private readonly entrenamentService = inject(EntrenamentService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  // Consultem l'estat del servei
  readonly estatServei = this.entrenamentService.estat;

  // Guardem els filtres actuals
  filtres = signal({
    text: '',
    categoria: ''
  });

  // Filtrem els entrenaments segons els criteris de cerca
  entrenaments = computed(() => {
    const filtres = this.filtres();

    return this.estatServei().elements.filter(entrenament => {

      const coincideixText = normalitzarText(entrenament.nom)
        .includes(normalitzarText(filtres.text));

      const coincideixCategoria =
        filtres.categoria === '' ||
        entrenament.categoria === filtres.categoria;

      return coincideixText && coincideixCategoria;
    });
  });

  constructor() {

    // Recuperem els filtres de la URL
    this.route.queryParamMap.pipe(
      takeUntilDestroyed()
    ).subscribe(params => {
      this.filtres.set({
        text: params.get('text') ?? '',
        categoria: params.get('categoria') ?? ''
      });
    });

    // Carreguem els entrenaments de l'API
    this.entrenamentService.obtenirEntrenaments().pipe(
      takeUntilDestroyed()
    ).subscribe({
      error: (error) => {
        console.error('Error carregant entrenaments:', error);
      }
    });
  }

  // Tornem a demanar els entrenaments a l'API
  reintentarCarrega(): void {
    this.entrenamentService.reintentar();
  }

  // Actualitzem els filtres a la URL
  aplicarFiltre(filtres: { text: string; categoria: string }): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        text: filtres.text.trim() || null,
        categoria: filtres.categoria || null
      },
      queryParamsHandling: 'merge'
    });
  }

  // Naveguem al detall de l'entrenament
  seleccionarEntrenament(entrenament: Entrenament): void {
    this.router.navigate(['/entrenaments', entrenament.id]);
  }

}
