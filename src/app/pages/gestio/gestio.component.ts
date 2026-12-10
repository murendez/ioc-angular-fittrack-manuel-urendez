
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { EntrenamentService } from '../../services/entrenament.service';
import { Entrenament } from '../../models/entrenament.model';

@Component({
  selector: 'app-gestio',
  imports: [ReactiveFormsModule],
  templateUrl: './gestio.component.html',
  styleUrl: './gestio.component.scss'
})
export class Gestio {

  private readonly authService = inject(AuthService);
  private readonly entrenamentService = inject(EntrenamentService);
  private readonly router = inject(Router);

  missatge = signal('');
  error = signal('');
  desant = signal(false);

  // Formulari d'alta d'entrenaments
  formulari = new FormGroup({
    nom: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    descripcio: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    categoria: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    durada: new FormControl(30, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1)]
    }),
    data: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    ubicacio: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    destacat: new FormControl(false, {
      nonNullable: true
    })
  });

  // Creem un entrenament nou a l'API
  crearEntrenament(): void {
    if (this.formulari.invalid || this.desant()) {
      return;
    }

    this.missatge.set('');
    this.error.set('');
    this.desant.set(true);

    const entrenament: Entrenament = {
      id: crypto.randomUUID(),
      ...this.formulari.getRawValue()
    };

    this.entrenamentService.crearEntrenament(entrenament).subscribe({
      next: () => {
        this.missatge.set('Entrenament creat correctament.');
        this.formulari.reset();
        this.desant.set(false);
      },
      error: () => {
        this.error.set('No s’ha pogut crear l’entrenament.');
        this.desant.set(false);
      }
    });
  }

  // Tanquem la sessió i tornem al catàleg
  tancarSessio(): void {
    this.authService.logout();
    this.router.navigate(['/entrenaments']);
  }

}
