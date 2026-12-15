import { Component, signal } from '@angular/core';
import { NAV, TALLER } from '../../data/taller';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly taller = TALLER;
  protected readonly nav = NAV;
  protected readonly abierto = signal(false);
  protected toggle() { this.abierto.update(v => !v); }
  protected cerrar() { this.abierto.set(false); }
}
