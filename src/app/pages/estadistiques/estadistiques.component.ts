
import { Component, inject, computed } from '@angular/core';
import { EntrenamentService } from '../../services/entrenament.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-estadistiques',
  imports: [],
  templateUrl: './estadistiques.component.html',
  styleUrl: './estadistiques.component.scss'
})
export class Estadistiques {

  private readonly entrenamentService = inject(EntrenamentService);

  readonly estatServei = this.entrenamentService.estat;

  // Calculem les estadístiques dels entrenaments
  totalEntrenaments = computed(() =>
    this.estatServei().elements.length
  );

  minutsTotals = computed(() =>
    this.estatServei().elements.reduce(
      (total, entrenament) => total + entrenament.durada, 0
    )
  );

  duradaMitjana = computed(() =>
    this.totalEntrenaments() > 0
      ? Math.round(this.minutsTotals() / this.totalEntrenaments())
      : 0
  );

  totalDestacats = computed(() =>
    this.estatServei().elements.filter(
      entrenament => entrenament.destacat
    ).length
  );

  constructor() {
    // Carreguem les dades de l'API
    this.entrenamentService.obtenirEntrenaments().pipe(
      takeUntilDestroyed()
    ).subscribe({
      error: error => console.error(error)
    });
  }

}
