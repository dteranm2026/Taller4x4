import { Component } from '@angular/core';
import { OPINIONES, TALLER } from '../../data/taller';

@Component({
  selector: 'app-opiniones',
  templateUrl: './opiniones.html',
  styleUrl: './opiniones.scss',
})
export class Opiniones {
  protected readonly opiniones = OPINIONES;
  protected readonly taller = TALLER;
  protected readonly huecos = [1, 2, 3];
  protected inicial(n: string) { return n.trim().charAt(0).toUpperCase(); }
}
