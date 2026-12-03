
import { Component, inject, signal } from '@angular/core';
import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  Router,
  ActivatedRoute,
  NavigationEnd
} from '@angular/router';
import { filter } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class App {

  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  // Guardem el nom de la pàgina actual
  breadcrumb = signal('');

  constructor() {

    // Actualitzem el fil d'Ariadna quan canviem de ruta
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      takeUntilDestroyed()
    ).subscribe(() => {
      this.actualitzarBreadcrumb();
    });

    this.actualitzarBreadcrumb();
  }

  // Obtenim el nom de la ruta activa
  private actualitzarBreadcrumb(): void {
    let ruta = this.activatedRoute;

    while (ruta.firstChild) {
      ruta = ruta.firstChild;
    }

    this.breadcrumb.set(ruta.snapshot.data['breadcrumb'] ?? '');
  }

}
