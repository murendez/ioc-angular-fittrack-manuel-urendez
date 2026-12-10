
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { Entrenament } from '../../models/entrenament.model';
import { TargetaEntrenament } from '../targeta-entrenament/targeta-entrenament.component';

@Component({
  selector: 'app-llista-entrenaments',
  imports: [TargetaEntrenament, ScrollingModule],
  templateUrl: './llista-entrenaments.component.html',
  styleUrl: './llista-entrenaments.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LlistaEntrenaments {

  // Rep la llista d'entrenaments del component pare
  @Input() entrenaments: Entrenament[] = [];

  // Permet avisar el pare quan se selecciona un entrenament
  @Output() entrenamentSeleccionat = new EventEmitter<Entrenament>();

  // Enviem l'entrenament seleccionat al component pare
  seleccionarEntrenament(entrenament: Entrenament) {
    this.entrenamentSeleccionat.emit(entrenament);
  }

  // Identifiquem cada entrenament pel seu ID
  trackById(index: number, entrenament: Entrenament): string {
    return entrenament.id;
  }

}
