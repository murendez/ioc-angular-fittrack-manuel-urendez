
import { Component, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class Login {

  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  error = signal('');

  // Formulari d'inici de sessió
  formulari = new FormGroup({
    usuari: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    }),
    contrasenya: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })
  });

  // Comprovem les credencials
  iniciarSessio(): void {

    this.error.set('');

    if (this.formulari.invalid) {
      return;
    }

    const { usuari, contrasenya } = this.formulari.getRawValue();

    if (this.authService.login(usuari, contrasenya)) {

      // Recuperem la ruta original
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

      // Tornem a la ruta protegida o al catàleg
      this.router.navigateByUrl(
        returnUrl === '/gestio' ? returnUrl : '/entrenaments'
      );

    } else {
      this.error.set('Usuari o contrasenya incorrectes.');
    }
  }

}
