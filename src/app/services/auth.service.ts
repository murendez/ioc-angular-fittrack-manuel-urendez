
import { Service, signal } from '@angular/core';

@Service()
export class AuthService {

  // Guardem l'estat de l'usuari
  private readonly _autenticat = signal(false);

  readonly autenticat = this._autenticat.asReadonly();

  // Comprovem les credencials de l'usuari
  login(usuari: string, contrasenya: string): boolean {
    if (usuari === 'admin' && contrasenya === 'fittrack123') {
      this._autenticat.set(true);
      return true;
    }

    return false;
  }

  // Tanquem la sessió
  logout(): void {
    this._autenticat.set(false);
  }

}
