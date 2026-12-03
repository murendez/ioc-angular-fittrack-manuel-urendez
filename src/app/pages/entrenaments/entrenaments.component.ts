
import { Component, inject, signal, effect } from '@angular/core';
import { LlistaEntrenaments } from '../../components/llista-entrenaments/llista-entrenaments.component';
import { FiltreEntrenaments } from '../../components/filtre-entrenaments/filtre-entrenaments.component';
import { Entrenament } from '../../models/entrenament.model';
import { DatePipe } from '@angular/common';
import { EntrenamentService, normalitzarText } from '../../services/entrenament.service';

@Component({
  selector: 'app-entrenaments',
  imports: [LlistaEntrenaments, FiltreEntrenaments, DatePipe],
  templateUrl: './entrenaments.component.html',
  styleUrl: './entrenaments.component.scss'
})
export class Entrenaments {

  private readonly entrenamentService = inject(EntrenamentService);

  // Consultem l'estat del servei
  readonly estatServei = this.entrenamentService.estat;

  private totsElsEntrenaments: Entrenament[] = [];

  entrenaments = signal<Entrenament[]>([]);

  entrenamentSeleccionat: Entrenament | null = null;

  // Actualitzem la llista quan rebem les dades
  private readonly sincronitzarEntrenaments = effect(() => {
    const estat = this.estatServei();

    if (estat.estat === 'exit') {
      this.totsElsEntrenaments = estat.elements;
      this.entrenaments.set(estat.elements);
    }
  });

  constructor() {
    this.entrenamentService.obtenirEntrenaments().subscribe({
      next: (dades) => {
        this.totsElsEntrenaments = dades;
        this.entrenaments.set(dades);
      },
      error: (error) => {
        console.error('Error carregant entrenaments:', error);
      }
    });
  }

  // Tornem a demanar els entrenaments a l'API
  reintentarCarrega(): void {
    this.entrenamentService.reintentar();
  }

  // Apliquem els filtres de cerca i categoria
  aplicarFiltre(filtres: { text: string; categoria: string }) {

    this.entrenamentSeleccionat = null;

    this.entrenaments.set(this.totsElsEntrenaments.filter(entrenament => {

      const coincideixText = normalitzarText(entrenament.nom)
        .includes(normalitzarText(filtres.text));

      const coincideixCategoria =
        filtres.categoria === '' ||
        entrenament.categoria === filtres.categoria;

      return coincideixText && coincideixCategoria;
    }));
  }

  // Guardem l'entrenament seleccionat
  seleccionarEntrenament(entrenament: Entrenament) {
    this.entrenamentSeleccionat = entrenament;
  }

}
